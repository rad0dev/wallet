import type {
  InvestmentWithSummary,
  NewInvestment,
  NewInvestmentTransaction,
  UpdatedInvestment,
} from '../domain/investment'

import {
  InsufficientFundsError,
  InvestmentNotFoundError,
  InvestmentTransactionsNotSupportedError,
  InvestmentTypeChangeNotSupportedError,
  WalletNotFoundError,
} from '../domain/errors'
import { isBefore } from 'date-fns'
import { summarizeInvestment } from '../domain/investment'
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
  asOf: Date,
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

  return summarizeInvestment(investment, asOf)
}

export async function getInvestmentsByWalletId(
  walletId: string,
  asOf: Date,
  userId: string
) {
  await ensureWalletExists(walletId, userId)

  const investments = await investmentRepository.findInvestmentsByWalletId(
    walletId,
    userId
  )

  return investments.map((investment) => summarizeInvestment(investment, asOf))
}

export async function createInvestment(
  investment: NewInvestment,
  asOf: Date,
  userId: string
): Promise<InvestmentWithSummary> {
  await ensureWalletExists(investment.walletId, userId)

  return summarizeInvestment(
    await investmentRepository.createInvestment(investment, userId),
    asOf
  )
}

export async function updateInvestment(
  investment: UpdatedInvestment,
  asOf: Date,
  userId: string
): Promise<InvestmentWithSummary> {
  const existingInvestment = await ensureInvestmentExists(
    investment.id,
    investment.walletId,
    userId
  )

  if (existingInvestment.type !== investment.type) {
    throw new InvestmentTypeChangeNotSupportedError(investment.id)
  }

  return summarizeInvestment(
    await investmentRepository.updateInvestment(investment, userId),
    asOf
  )
}

export async function createInvestmentTransaction(
  transaction: NewInvestmentTransaction,
  walletId: string,
  asOf: Date,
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

  const exceedsBalance = (date: Date) =>
    transaction.amount.gt(summarizeInvestment(investment, date).summary.balance)

  if (
    transaction.type === 'WITHDRAWAL' &&
    (exceedsBalance(asOf) ||
      (isBefore(transaction.date, asOf) && exceedsBalance(transaction.date)))
  ) {
    throw new InsufficientFundsError(investment.id)
  }

  return summarizeInvestment(
    await investmentRepository.createSavingsAccountTransaction(
      transaction,
      walletId,
      userId
    ),
    asOf
  )
}
