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
  balance: Decimal
  profit: Decimal
}

export type WalletWithSummary = Wallet & {
  summary: WalletSummary
}

export type WalletWithInvestments = WalletWithSummary & {
  investments: InvestmentWithSummary[]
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
  return {
    invested: investments.reduce(
      (invested, investment) => invested.plus(investment.summary.invested),
      new Decimal(0)
    ),
    balance: investments.reduce(
      (balance, investment) => balance.plus(investment.summary.balance),
      new Decimal(0)
    ),
    profit: investments.reduce(
      (profit, investment) => profit.plus(investment.summary.profit),
      new Decimal(0)
    ),
  }
}
