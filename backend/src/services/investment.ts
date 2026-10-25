import { WalletNotFoundError } from '../domain/errors'
import type { Investment, NewInvestment } from '../domain/investment'
import * as investmentRepository from '../repositories/investment'
import { findWalletById } from '../repositories/wallet'

async function ensureWalletExists(userId: string, walletId: string) {
  const wallet = await findWalletById(userId, walletId)

  if (!wallet) {
    throw new WalletNotFoundError(walletId)
  }
}

export async function findInvestmentsByWalletId(
  userId: string,
  walletId: string
): Promise<Investment[]> {
  await ensureWalletExists(userId, walletId)

  return investmentRepository.findInvestmentsByWalletId(userId, walletId)
}

export async function createInvestment(
  userId: string,
  investment: NewInvestment
): Promise<Investment> {
  await ensureWalletExists(userId, investment.walletId)

  return investmentRepository.createInvestment(userId, investment)
}
