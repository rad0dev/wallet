import type { DepositPeriodType } from '@/features/investment/schemas/deposit-details.schema'
import type { InvestmentType } from '@/features/investment/schemas/investment.schema'

import { DepositPeriodTypeSchema } from '@/features/investment/schemas/deposit-details.schema'
import { InvestmentTypeSchema } from '@/features/investment/schemas/investment.schema'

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
