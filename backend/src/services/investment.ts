import type {
  Investment,
  InvestmentWithSummary,
  NewInvestment,
  NewInvestmentTransaction,
  SavingsAccount,
  UpdatedInvestment,
} from '../domain/investment'

import {
  InsufficientFundsError,
  InvestmentNotFoundError,
  InvestmentTransactionsNotSupportedError,
  InvestmentTypeChangeNotSupportedError,
  NegativeBalanceError,
  WalletNotFoundError,
} from '../domain/errors'
import {
  hasNegativeBalance,
  prepareInvestmentChartData,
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

  const ensureNonNegativeBalance = (currentInvestment: Investment) => {
    if (
      investment.type === 'SAVINGS_ACCOUNT' &&
      currentInvestment.type === 'SAVINGS_ACCOUNT' &&
      hasNegativeBalance(
        {
          ...currentInvestment,
          details: {
            ...investment.details,
            transactions: currentInvestment.details.transactions,
          },
        },
        asOf
      )
    ) {
      throw new NegativeBalanceError(investment.id)
    }
  }

  return summarizeInvestment(
    await investmentRepository.updateInvestment(
      investment,
      userId,
      ensureNonNegativeBalance
    ),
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

  const ensureSufficientFunds = (savingsAccount: SavingsAccount) => {
    if (
      transaction.type === 'WITHDRAWAL' &&
      hasNegativeBalance(
        {
          ...savingsAccount,
          details: {
            ...savingsAccount.details,
            transactions: [...savingsAccount.details.transactions, transaction],
          },
        },
        asOf
      )
    ) {
      throw new InsufficientFundsError(savingsAccount.id)
    }
  }

  return summarizeInvestment(
    await investmentRepository.createSavingsAccountTransaction(
      transaction,
      walletId,
      userId,
      ensureSufficientFunds
    ),
    asOf
  )
}

export async function getInvestmentChartDataById(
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

  return prepareInvestmentChartData(investment, asOf)
}
