import type { InvestmentType, Prisma } from '../generated/prisma/client'

import { prisma } from '../lib/prisma'

const DETAILS_RELATION = {
  DEPOSIT: 'deposit',
  SAVINGS_ACCOUNT: 'savingsAccount',
} as const satisfies Record<InvestmentType, string>

const INVESTMENT_INCLUDE = { deposit: true, savingsAccount: true } as const

function toInvestmentDto(
  investment: Prisma.InvestmentGetPayload<{
    include: typeof INVESTMENT_INCLUDE
  }>
) {
  const { id, name, type, createdAt } = investment
  const record = investment[DETAILS_RELATION[type]]

  if (!record) {
    throw new Error(`Investment ${id} has no ${type} details`)
  }

  const { investmentId, startDate, ...details } = record

  return {
    id,
    name,
    type,
    createdAt,
    details: { ...details, startDate: startDate.toISOString().slice(0, 10) },
  }
}

export async function findInvestmentsByWalletId(
  userId: string,
  walletId: string
) {
  const investments = await prisma.investment.findMany({
    where: {
      wallet: {
        id: walletId,
        userId,
      },
    },
    include: INVESTMENT_INCLUDE,
  })

  return investments.map(toInvestmentDto)
}

export async function findInvestmentById(userId: string, id: string) {
  const investment = await prisma.investment.findUnique({
    where: { id, wallet: { userId } },
    include: INVESTMENT_INCLUDE,
  })

  return investment && toInvestmentDto(investment)
}

export async function createInvestment(
  userId: string,
  {
    walletId,
    name,
    type,
    details,
  }: {
    walletId: string
    name: string
    type: InvestmentType
    details:
      | Prisma.DepositCreateWithoutInvestmentInput
      | Prisma.SavingsAccountCreateWithoutInvestmentInput
  }
) {
  const investment = await prisma.investment.create({
    data: {
      name,
      type,
      wallet: {
        connect: {
          id: walletId,
          userId,
        },
      },
      [DETAILS_RELATION[type]]: {
        create: { ...details, startDate: new Date(details.startDate) },
      },
    },
    include: INVESTMENT_INCLUDE,
  })

  return toInvestmentDto(investment)
}

export function deleteInvestment(userId: string, id: string) {
  return prisma.investment.delete({
    where: {
      id,
      wallet: { userId },
    },
  })
}
