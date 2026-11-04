import type { InvestmentWithSummary } from './investment'

import { Decimal } from 'decimal.js'

export type Wallet = {
  id: string
  userId: string
  name: string
}

export type NewWallet = {
  userId: string
  name: string
}

export type WalletSummary = {
  invested: Decimal
  interest: Decimal
  balance: Decimal
  interestRate: Decimal
}

export type WalletWithSummary = Wallet & {
  summary: WalletSummary
}

export type WalletsSummary = {
  balance: Decimal
}

export function summarizeWallets(wallets: WalletWithSummary[]): WalletsSummary {
  return {
    balance: wallets.reduce(
      (balance, wallet) => balance.plus(wallet.summary.balance),
      new Decimal(0)
    ),
  }
}

export function summarizeWallet(
  investments: InvestmentWithSummary[]
): WalletSummary {
  const balance = investments.reduce(
    (balance, investment) => balance.plus(investment.summary.balance),
    new Decimal(0)
  )
  const weightedInterestRate = investments.reduce(
    (weighted, investment) =>
      weighted.plus(
        investment.summary.balance.times(investment.summary.interestRate)
      ),
    new Decimal(0)
  )

  return {
    invested: investments.reduce(
      (invested, investment) => invested.plus(investment.summary.invested),
      new Decimal(0)
    ),
    interest: investments.reduce(
      (interest, investment) => interest.plus(investment.summary.interest),
      new Decimal(0)
    ),
    balance,
    interestRate: balance.isZero()
      ? new Decimal(0)
      : weightedInterestRate
          .dividedBy(balance)
          .toDecimalPlaces(2, Decimal.ROUND_HALF_UP),
  }
}
