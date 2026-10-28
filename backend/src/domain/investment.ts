import type { Decimal } from 'decimal.js'

export type DepositDetails = {
  amount: Decimal
  annualInterestRate: Decimal
  period: number
  periodType: 'DAYS' | 'MONTHS' | 'YEARS'
  startDate: Date
}

export type NewDepositDetails = DepositDetails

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

export type NewSavingsAccountDetails = Omit<
  SavingsAccountDetails,
  'transactions'
>

export type InvestmentVariant =
  | { type: 'DEPOSIT'; details: DepositDetails }
  | { type: 'SAVINGS_ACCOUNT'; details: SavingsAccountDetails }

export type NewInvestmentVariant =
  | { type: 'DEPOSIT'; details: NewDepositDetails }
  | { type: 'SAVINGS_ACCOUNT'; details: NewSavingsAccountDetails }

export type Investment = InvestmentVariant & {
  id: string
  walletId: string
  name: string
  createdAt: Date
}

export type NewInvestment = NewInvestmentVariant & {
  walletId: string
  name: string
}

export type SavingsAccount = Extract<Investment, { type: 'SAVINGS_ACCOUNT' }>

export type SavingsAccountTransaction = {
  investmentId: string
  type: 'CONTRIBUTION' | 'WITHDRAWAL'
  amount: Decimal
  date: Date
}

export type NewSavingsAccountTransaction = SavingsAccountTransaction

export type NewInvestmentTransaction = NewSavingsAccountTransaction
