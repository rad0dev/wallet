import { Decimal } from 'decimal.js'
import { WalletNotFoundError } from '../domain/errors'
import type {
  Investment,
  NewInvestment,
  NewInvestmentTransaction,
} from '../domain/investment'
import * as investmentRepository from '../repositories/investment'
import * as walletRepository from '../repositories/wallet'

async function ensureWalletExists(walletId: string, userId: string) {
  const wallet = await walletRepository.findWalletById(walletId, userId)

  if (!wallet) {
    throw new WalletNotFoundError(walletId)
  }
}

async function ensureInvestmentExists(
  investmentId: string,
  walletId: string,
  userId: string
) {
  const investment = await investmentRepository.findInvestmentById(
    investmentId,
    walletId,
    userId
  )

  if (!investment) {
    throw new WalletNotFoundError(investmentId)
  }
}

export async function getInvestmentsByWalletId(
  walletId: string,
  userId: string
) {
  await ensureWalletExists(walletId, userId)

  const investments = await investmentRepository.findInvestmentsByWalletId(
    walletId,
    userId
  )

  return investments.map((investment) => {
    switch (investment.type) {
      case 'DEPOSIT': {
        return {
          ...investment,
          summary: {
            invested: investment.details.amount,
          },
        }
      }
      case 'SAVINGS_ACCOUNT': {
        return {
          ...investment,
          summary: {
            invested: new Decimal(10),
          },
        }
      }
    }
  })
}

export async function createInvestment(
  investment: NewInvestment,
  userId: string
): Promise<Investment> {
  await ensureWalletExists(investment.walletId, userId)

  return investmentRepository.createInvestment(investment, userId)
}

export async function createInvestmentTransaction(
  transaction: NewInvestmentTransaction,
  walletId: string,
  userId: string
): Promise<Investment> {
  await ensureInvestmentExists(transaction.investmentId, walletId, userId)

  return investmentRepository.createSavingsAccountTransaction(
    transaction,
    walletId,
    userId
  )
}
