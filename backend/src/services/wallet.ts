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

export function findWalletById(userId: string, id: string) {
  return prisma.wallet.findUnique({
    where: { userId, id },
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

export function deleteWallet(userId: string, id: string) {
  return prisma.wallet.delete({
    where: {
      userId,
      id,
    },
  })
}
