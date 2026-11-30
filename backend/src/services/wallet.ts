import type { WalletWithInvestments } from '../domain/wallet'

import { summarizeInvestment } from '../domain/investment'
import { summarizeWallet, summarizeWallets } from '../domain/wallet'
import * as investmentRepository from '../repositories/investment'
import * as walletRepository from '../repositories/wallet'

export async function getWallets(asOf: Date, userId: string) {
  const [wallets, investments] = await Promise.all([
    walletRepository.findWalletsByUserId(userId),
    investmentRepository.findInvestmentsByUserId(userId),
  ])

  const investmentsWithSummary = investments.map((investment) =>
    summarizeInvestment(investment, asOf)
  )
  const walletsWithSummary = wallets.map((wallet) => ({
    ...wallet,
    summary: summarizeWallet(
      investmentsWithSummary.filter(
        (investment) => investment.walletId === wallet.id
      )
    ),
  }))

  return {
    wallets: walletsWithSummary,
    summary: summarizeWallets(walletsWithSummary),
  }
}

export async function getWalletById(
  id: string,
  asOf: Date,
  userId: string
): Promise<WalletWithInvestments | null> {
  const [wallet, investments] = await Promise.all([
    walletRepository.findWalletById(id, userId),
    investmentRepository.findInvestmentsByWalletId(id, userId),
  ])

  if (wallet === null) {
    return null
  }

  const investmentsWithSummary = investments.map((investment) =>
    summarizeInvestment(investment, asOf)
  )

  return {
    ...wallet,
    summary: summarizeWallet(investmentsWithSummary),
    investments: investmentsWithSummary,
  }
}
