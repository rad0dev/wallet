import type { InvestmentType } from '@/features/investment/schemas/investment.schema'

import { z } from 'zod'

import { DepositDetailsFormSchema } from '@/features/investment/schemas/deposit-details.schema'
import { SavingsAccountDetailsFormSchema } from '@/features/investment/schemas/savings-account-details.schema'

export const InvestmentDetailsFormSchemas = {
  DEPOSIT: DepositDetailsFormSchema,
  SAVINGS_ACCOUNT: SavingsAccountDetailsFormSchema,
} satisfies Record<InvestmentType, z.ZodType>

export type InvestmentDetailsFormValues = {
  [K in InvestmentType]: z.input<(typeof InvestmentDetailsFormSchemas)[K]>
}
