import { Decimal } from 'decimal.js'
import type { Prisma } from '../generated/prisma/client'
import type {
  SavingsAccount,
  Investment,
  NewInvestment,
  NewSavingsAccountTransaction,
} from '../domain/investment'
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

function toCreateInvestment(
  investment: NewInvestment,
  userId: string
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
      const { rates, ...account } = investment.details

      return {
        ...base,
        savingsAccount: {
          create: {
            ...account,
            rates: { create: rates },
          },
        },
      }
    }
  }
}

export async function findInvestmentsByWalletId(
  walletId: string,
  userId: string
): Promise<Investment[]> {
  const rows = await prisma.investment.findMany({
    where: { wallet: { id: walletId, userId } },
    include: INVESTMENT_INCLUDE,
  })

  return rows.map(toDomain)
}

export async function findInvestmentById(
  id: string,
  walletId: string,
  userId: string
): Promise<Investment | null> {
  const row = await prisma.investment.findUnique({
    where: { id, wallet: { id: walletId, userId } },
    include: INVESTMENT_INCLUDE,
  })

  return row && toDomain(row)
}

export async function createInvestment(
  investment: NewInvestment,
  userId: string
): Promise<Investment> {
  const row = await prisma.investment.create({
    data: toCreateInvestment(investment, userId),
    include: INVESTMENT_INCLUDE,
  })

  return toDomain(row)
}

export async function deleteInvestment(
  id: string,
  walletId: string,
  userId: string
): Promise<boolean> {
  const { count } = await prisma.investment.deleteMany({
    where: { id, wallet: { id: walletId, userId } },
  })

  return count > 0
}

function toCreateSavingsAccountTransaction(
  transaction: NewSavingsAccountTransaction,
  walletId: string,
  userId: string
): Prisma.SavingsAccountTransactionCreateInput {
  return {
    type: transaction.type,
    amount: transaction.amount,
    date: transaction.date,
    savingsAccount: {
      connect: {
        investmentId: transaction.investmentId,
        investment: { wallet: { id: walletId, userId } },
      },
    },
  }
}

export async function createSavingsAccountTransaction(
  transaction: NewSavingsAccountTransaction,
  walletId: string,
  userId: string
): Promise<Investment> {
  const row = await prisma.$transaction(async (tx) => {
    await tx.savingsAccountTransaction.create({
      data: toCreateSavingsAccountTransaction(transaction, walletId, userId),
    })

    const row = await tx.investment.findUnique({
      where: {
        id: transaction.investmentId,
        wallet: { id: walletId, userId },
      },
      include: INVESTMENT_INCLUDE,
    })

    if (!row) {
      throw new Error(`Investment ${transaction.investmentId} not found`)
    }

    return row
  })

  return toDomain(row)
}
