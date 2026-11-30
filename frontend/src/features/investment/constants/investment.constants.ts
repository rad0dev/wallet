import type {
  DepositPeriodType,
  GovernmentBondKind,
  InvestmentType,
  SavingsAccountCapitalization,
  SavingsAccountTransactionType,
} from '@wallet/contracts/investment'

import {
  DepositPeriodTypeSchema,
  GovernmentBondKindSchema,
  InvestmentTypeSchema,
  SavingsAccountCapitalizationSchema,
  SavingsAccountTransactionTypeSchema,
} from '@wallet/contracts/investment'

export const INVESTMENT_TYPE_LABELS: Record<InvestmentType, string> = {
  DEPOSIT: 'Deposit',
  SAVINGS_ACCOUNT: 'Savings Account',
  GOVERNMENT_BOND: 'Government Bond',
}

export const INVESTMENT_TYPE_OPTIONS = InvestmentTypeSchema.options.map(
  (value) => ({
    value,
    label: INVESTMENT_TYPE_LABELS[value],
  })
)

export const GOVERNMENT_BOND_KIND_LABELS: Record<GovernmentBondKind, string> = {
  OTS: 'OTS - 3-month fixed rate',
  ROR: 'ROR - 1-year floating rate',
  DOR: 'DOR - 2-year floating rate',
  TOS: 'TOS – 3-year fixed rate',
  COI: 'COI – 4-year inflation-indexed',
  EDO: 'EDO – 10-year inflation-indexed',
}

export const GOVERNMENT_BOND_KIND_OPTIONS =
  GovernmentBondKindSchema.options.map((value) => ({
    value,
    label: GOVERNMENT_BOND_KIND_LABELS[value],
  }))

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
