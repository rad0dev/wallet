import { summarizeInvestment } from '../domain/investment'
import { summarizeWallet } from '../domain/wallet'
import * as investmentRepository from '../repositories/investment'
import * as walletRepository from '../repositories/wallet'

export async function getWalletById(id: string, userId: string) {
  const [wallet, investments] = await Promise.all([
    walletRepository.findWalletById(id, userId),
    investmentRepository.findInvestmentsByWalletId(id, userId),
  ])

  if (wallet === null) {
    return null
  }

  return {
    ...wallet,
    summary: summarizeWallet(
      investments.map((investment) => summarizeInvestment(investment))
    ),
  }
}
