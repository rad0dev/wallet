import type { Decimal } from 'decimal.js'

export type DepositDetails = {
  amount: Decimal
  annualInterestRate: Decimal
  period: number
  periodType: 'DAYS' | 'MONTHS' | 'YEARS'
  startDate: Date
}

export type SavingsAccountDetails = {
  capitalization: 'DAILY' | 'MONTHLY'
  capitalizationDay: number | null
  startDate: Date
  rates: { annualInterestRate: Decimal; validFrom: Date }[]
  transactions: {
    type: 'CONTRIBUTION' | 'WITHDRAWAL'
    amount: Decimal
    date: Date
  }[]
}

export type InvestmentVariant =
  | { type: 'DEPOSIT'; details: DepositDetails }
  | { type: 'SAVINGS_ACCOUNT'; details: SavingsAccountDetails }

export type Investment = InvestmentVariant & {
  id: string
  walletId: string
  name: string
  createdAt: Date
}

export type NewInvestment = InvestmentVariant & {
  walletId: string
  name: string
}
