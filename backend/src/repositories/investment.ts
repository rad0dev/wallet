import { Decimal } from 'decimal.js'
import type { Prisma } from '../generated/prisma/client'
import type {
  Investment,
  NewInvestment,
  NewSavingsAccountTransaction,
  SavingsAccount,
  UpdatedInvestment,
} from '../domain/investment'
import {
  InvestmentNotFoundError,
  InvestmentTransactionsNotSupportedError,
} from '../domain/errors'
import { prisma } from '../lib/prisma'

const INVESTMENT_INCLUDE = {
  wallet: { select: { id: true, name: true } },
  deposit: true,
  governmentBond: true,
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
    wallet: { id: row.wallet.id, name: row.wallet.name },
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
    case 'GOVERNMENT_BOND': {
      const governmentBond = row.governmentBond

      if (!governmentBond) {
        throw new Error(`Investment ${row.id} has no governmentBond row`)
      }

      return {
        ...base,
        type: 'GOVERNMENT_BOND',
        details: {
          kind: governmentBond.kind,
          quantity: governmentBond.quantity,
          startDate: governmentBond.startDate,
          annualInterestRates: governmentBond.annualInterestRates.map(
            (annualInterestRate) => new Decimal(annualInterestRate)
          ),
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
    case 'GOVERNMENT_BOND':
      return { ...base, governmentBond: { create: investment.details } }
  }
}

export async function findInvestmentsByUserId(
  userId: string
): Promise<Investment[]> {
  const rows = await prisma.investment.findMany({
    where: { wallet: { userId } },
    include: INVESTMENT_INCLUDE,
  })

  return rows.map(toDomain)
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

function toUpdateInvestment(
  investment: UpdatedInvestment
): Prisma.InvestmentUpdateInput {
  switch (investment.type) {
    case 'DEPOSIT':
      return {
        name: investment.name,
        deposit: { update: investment.details },
      }
    case 'SAVINGS_ACCOUNT': {
      const { rates, ...account } = investment.details

      return {
        name: investment.name,
        savingsAccount: {
          update: {
            ...account,
            rates: { deleteMany: {}, create: rates },
          },
        },
      }
    }
    case 'GOVERNMENT_BOND':
      return {
        name: investment.name,
        governmentBond: { update: investment.details },
      }
  }
}

async function findInvestmentForUpdate(
  tx: Prisma.TransactionClient,
  id: string,
  walletId: string,
  userId: string
): Promise<Investment> {
  await tx.$queryRaw`SELECT 1 FROM "SavingsAccount" WHERE "investmentId" = ${id} FOR UPDATE`

  const row = await tx.investment.findUnique({
    where: { id, wallet: { id: walletId, userId } },
    include: INVESTMENT_INCLUDE,
  })

  if (!row) {
    throw new InvestmentNotFoundError(id)
  }

  return toDomain(row)
}

export async function updateInvestment(
  investment: UpdatedInvestment,
  userId: string,
  ensureAllowed: (currentInvestment: Investment) => void
): Promise<Investment> {
  const row = await prisma.$transaction(async (tx) => {
    ensureAllowed(
      await findInvestmentForUpdate(
        tx,
        investment.id,
        investment.walletId,
        userId
      )
    )

    return tx.investment.update({
      where: { id: investment.id, wallet: { id: investment.walletId, userId } },
      data: toUpdateInvestment(investment),
      include: INVESTMENT_INCLUDE,
    })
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
  userId: string,
  ensureAllowed: (savingsAccount: SavingsAccount) => void
): Promise<Investment> {
  const row = await prisma.$transaction(async (tx) => {
    const investment = await findInvestmentForUpdate(
      tx,
      transaction.investmentId,
      walletId,
      userId
    )

    if (investment.type !== 'SAVINGS_ACCOUNT') {
      throw new InvestmentTransactionsNotSupportedError(investment.id)
    }

    ensureAllowed(investment)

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
