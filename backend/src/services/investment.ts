import type { InvestmentWrite } from '../types/general'

import { prisma } from '../lib/prisma'

export function findInvestmentsByWalletId(userId: string, walletId: string) {
  return prisma.investment.findMany({
    where: {
      wallet: {
        id: walletId,
        userId,
      },
    },
    select: {
      id: true,
      name: true,
    },
  })
}

export function findInvestmentById(userId: string, id: string) {
  return prisma.investment.findUnique({
    where: { id, wallet: { userId } },
    select: {
      id: true,
      name: true,
    },
  })
}

export function createInvestment(userId: string, investment: InvestmentWrite) {
  const { walletId, name, type } = investment

  return prisma.investment.create({
    data: {
      name,
      type,
      wallet: {
        connect: {
          id: walletId,
          userId,
        },
      },
    },
  })
}

export function deleteInvestment(userId: string, id: string) {
  return prisma.investment.delete({
    where: {
      id,
      wallet: { userId },
    },
  })
}
