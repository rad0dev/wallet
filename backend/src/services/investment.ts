import type {
  InvestmentWithSummary,
  NewInvestment,
  NewInvestmentTransaction,
} from '../domain/investment'

import {
  InsufficientFundsError,
  InvestmentNotFoundError,
  InvestmentTransactionsNotSupportedError,
  WalletNotFoundError,
} from '../domain/errors'
import {
  countSavingsAccountInvested,
  summarizeInvestment,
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
    throw new InvestmentNotFoundError(investmentId)
  }

  return investment
}

export async function getInvestmentById(
  id: string,
  walletId: string,
  userId: string
) {
  const investment = await investmentRepository.findInvestmentById(
    id,
    walletId,
    userId
  )

  if (investment === null) {
    return null
  }

  return summarizeInvestment(investment)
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

  return investments.map((investment) => summarizeInvestment(investment))
}

export async function createInvestment(
  investment: NewInvestment,
  userId: string
): Promise<InvestmentWithSummary> {
  await ensureWalletExists(investment.walletId, userId)

  return summarizeInvestment(
    await investmentRepository.createInvestment(investment, userId)
  )
}

export async function createInvestmentTransaction(
  transaction: NewInvestmentTransaction,
  walletId: string,
  userId: string
): Promise<InvestmentWithSummary> {
  const investment = await ensureInvestmentExists(
    transaction.investmentId,
    walletId,
    userId
  )

  if (investment.type !== 'SAVINGS_ACCOUNT') {
    throw new InvestmentTransactionsNotSupportedError(investment.id)
  }

  if (
    transaction.type === 'WITHDRAWAL' &&
    transaction.amount.gt(
      countSavingsAccountInvested(investment.details.transactions)
    )
  ) {
    throw new InsufficientFundsError(investment.id)
  }

  return summarizeInvestment(
    await investmentRepository.createSavingsAccountTransaction(
      transaction,
      walletId,
      userId
    )
  )
}
