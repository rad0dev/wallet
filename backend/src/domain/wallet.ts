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
}

export function summarizeWallet(
  investments: InvestmentWithSummary[]
): WalletSummary {
  return {
    invested: investments.reduce(
      (invested, investment) => invested.plus(investment.summary.invested),
      new Decimal(0)
    ),
  }
}
