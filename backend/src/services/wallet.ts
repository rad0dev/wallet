import { prisma } from '../lib/prisma'

export function findWalletsByUserId(userId: string) {
  return prisma.wallet.findMany({
    where: { userId },
    select: {
      id: true,
      name: true,
    },
  })
}

export function createWallet(userId: string, name: string) {
  return prisma.wallet.create({
    data: {
      userId,
      name,
    },
  })
}
