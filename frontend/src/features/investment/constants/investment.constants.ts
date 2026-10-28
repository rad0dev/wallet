import type {
  DepositPeriodType,
  InvestmentType,
  SavingsAccountCapitalization,
  SavingsAccountTransactionType,
} from '@wallet/contracts/investment'

import {
  DepositPeriodTypeSchema,
  InvestmentTypeSchema,
  SavingsAccountCapitalizationSchema,
  SavingsAccountTransactionTypeSchema,
} from '@wallet/contracts/investment'

export const INVESTMENT_TYPE_LABELS: Record<InvestmentType, string> = {
  DEPOSIT: 'Deposit',
  SAVINGS_ACCOUNT: 'Savings Account',
}

export const INVESTMENT_TYPE_OPTIONS = InvestmentTypeSchema.options.map(
  (value) => ({
    value,
    label: INVESTMENT_TYPE_LABELS[value],
  })
)

export const DEPOSIT_PERIOD_TYPE_LABELS: Record<DepositPeriodType, string> = {
  DAYS: 'Days',
  MONTHS: 'Months',
  YEARS: 'Years',
}

export const DEPOSIT_PERIOD_TYPE_OPTIONS = DepositPeriodTypeSchema.options.map(
  (value) => ({
    value,
    label: DEPOSIT_PERIOD_TYPE_LABELS[value],
  })
)

export const SAVINGS_ACCOUNT_CAPITALIZATION_LABELS: Record<
  SavingsAccountCapitalization,
  string
> = {
  DAILY: 'Daily',
  MONTHLY: 'Monthly',
}

export const SAVINGS_ACCOUNT_CAPITALIZATION_OPTIONS =
  SavingsAccountCapitalizationSchema.options.map((value) => ({
    value,
    label: SAVINGS_ACCOUNT_CAPITALIZATION_LABELS[value],
  }))

export const SAVINGS_ACCOUNT_TRANSACTION_TYPE_LABELS: Record<
  SavingsAccountTransactionType,
  string
> = {
  CONTRIBUTION: 'Contribution',
  WITHDRAWAL: 'Withdrawal',
}

export const SAVINGS_ACCOUNT_TRANSACTION_TYPE_OPTIONS =
  SavingsAccountTransactionTypeSchema.options.map((value) => ({
    value,
    label: SAVINGS_ACCOUNT_TRANSACTION_TYPE_LABELS[value],
  }))
