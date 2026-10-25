import { Decimal } from 'decimal.js'
import type { Prisma } from '../generated/prisma/client'
import type { Investment, NewInvestment } from '../domain/investment'
import { prisma } from '../lib/prisma'

const INVESTMENT_INCLUDE = {
  deposit: true,
  savingsAccount: {
    include: {
      rates: { orderBy: { validFrom: 'asc' } },
      transactions: { orderBy: { date: 'asc' } },
    },
  },
} satisfies Prisma.InvestmentInclude

type InvestmentRow = Prisma.InvestmentGetPayload<{
  include: typeof INVESTMENT_INCLUDE
}>

function toDomain(row: InvestmentRow): Investment {
  const base = {
    id: row.id,
    walletId: row.walletId,
    name: row.name,
    createdAt: row.createdAt,
  }

  switch (row.type) {
    case 'DEPOSIT': {
      const deposit = row.deposit

      if (!deposit) {
        throw new Error(`Investment ${row.id} has no deposit row`)
      }

      return {
        ...base,
        type: 'DEPOSIT',
        details: {
          amount: new Decimal(deposit.amount),
          annualInterestRate: new Decimal(deposit.annualInterestRate),
          period: deposit.period,
          periodType: deposit.periodType,
          startDate: deposit.startDate,
        },
      }
    }
    case 'SAVINGS_ACCOUNT': {
      const account = row.savingsAccount

      if (!account) {
        throw new Error(`Investment ${row.id} has no savingsAccount row`)
      }

      return {
        ...base,
        type: 'SAVINGS_ACCOUNT',
        details: {
          capitalization: account.capitalization,
          capitalizationDay: account.capitalizationDay,
          startDate: account.startDate,
          rates: account.rates.map((rate) => ({
            annualInterestRate: new Decimal(rate.annualInterestRate),
            validFrom: rate.validFrom,
          })),
          transactions: account.transactions.map((transaction) => ({
            type: transaction.type,
            amount: new Decimal(transaction.amount),
            date: transaction.date,
          })),
        },
      }
    }
  }
}

function toCreateData(
  userId: string,
  investment: NewInvestment
): Prisma.InvestmentCreateInput {
  const base = {
    name: investment.name,
    type: investment.type,
    wallet: { connect: { id: investment.walletId, userId } },
  }

  switch (investment.type) {
    case 'DEPOSIT':
      return { ...base, deposit: { create: investment.details } }
    case 'SAVINGS_ACCOUNT': {
      const { rates, transactions, ...account } = investment.details

      return {
        ...base,
        savingsAccount: {
          create: {
            ...account,
            rates: { create: rates },
            transactions: { create: transactions },
          },
        },
      }
    }
  }
}

export async function findInvestmentsByWalletId(
  userId: string,
  walletId: string
): Promise<Investment[]> {
  const rows = await prisma.investment.findMany({
    where: { wallet: { id: walletId, userId } },
    include: INVESTMENT_INCLUDE,
  })

  return rows.map(toDomain)
}

export async function findInvestmentById(
  userId: string,
  id: string
): Promise<Investment | null> {
  const row = await prisma.investment.findUnique({
    where: { id, wallet: { userId } },
    include: INVESTMENT_INCLUDE,
  })

  return row && toDomain(row)
}

export async function createInvestment(
  userId: string,
  investment: NewInvestment
): Promise<Investment> {
  const row = await prisma.investment.create({
    data: toCreateData(userId, investment),
    include: INVESTMENT_INCLUDE,
  })

  return toDomain(row)
}

export async function deleteInvestment(
  userId: string,
  id: string
): Promise<boolean> {
  const { count } = await prisma.investment.deleteMany({
    where: { id, wallet: { userId } },
  })

  return count > 0
}
