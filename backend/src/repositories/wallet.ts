import type { Prisma } from '../generated/prisma/client'
import type { NewWallet, Wallet } from '../domain/wallet'
import { prisma } from '../lib/prisma'

function toDomain(row: Prisma.WalletModel): Wallet {
  return {
    id: row.id,
    userId: row.userId,
    name: row.name,
  }
}

export async function findWalletsByUserId(userId: string): Promise<Wallet[]> {
  const rows = await prisma.wallet.findMany({
    where: { userId },
  })

  return rows.map(toDomain)
}

export async function findWalletById(
  userId: string,
  id: string
): Promise<Wallet | null> {
  const row = await prisma.wallet.findUnique({
    where: { id, userId },
  })

  return row && toDomain(row)
}

export async function createWallet(wallet: NewWallet): Promise<Wallet> {
  const row = await prisma.wallet.create({
    data: { userId: wallet.userId, name: wallet.name },
  })

  return toDomain(row)
}

export async function deleteWallet(
  userId: string,
  id: string
): Promise<boolean> {
  const { count } = await prisma.wallet.deleteMany({
    where: { id, userId },
  })

  return count > 0
}
