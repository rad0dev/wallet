import { z } from 'zod'

import {
  DepositDetailsDtoSchema,
  DepositDetailsSchema,
} from '@/features/investment/schemas/deposit-details.schema'
import {
  SavingsAccountDetailsDtoSchema,
  SavingsAccountDetailsSchema,
} from '@/features/investment/schemas/savings-account-details.schema'

export const InvestmentTypeSchema = z.enum(['DEPOSIT', 'SAVINGS_ACCOUNT'])
export type InvestmentType = z.infer<typeof InvestmentTypeSchema>

const InvestmentBaseDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.iso.datetime(),
})

export const InvestmentDtoSchema = z.discriminatedUnion('type', [
  InvestmentBaseDtoSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.DEPOSIT),
    details: DepositDetailsDtoSchema,
  }),
  InvestmentBaseDtoSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.SAVINGS_ACCOUNT),
    details: SavingsAccountDetailsDtoSchema,
  }),
])
export type InvestmentDto = z.infer<typeof InvestmentDtoSchema>

const InvestmentBaseSchema = InvestmentBaseDtoSchema.extend({
  createdAt: InvestmentBaseDtoSchema.shape.createdAt.transform(
    (value) => new Date(value)
  ),
})

export const InvestmentSchema = z.discriminatedUnion('type', [
  InvestmentBaseSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.DEPOSIT),
    details: DepositDetailsSchema,
  }),
  InvestmentBaseSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.SAVINGS_ACCOUNT),
    details: SavingsAccountDetailsSchema,
  }),
])
export type Investment = z.infer<typeof InvestmentSchema>

const CreateInvestmentBaseDtoSchema = InvestmentBaseDtoSchema.pick({
  name: true,
})

export const CreateInvestmentDtoSchema = z.discriminatedUnion('type', [
  CreateInvestmentBaseDtoSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.DEPOSIT),
    details: DepositDetailsDtoSchema,
  }),
  CreateInvestmentBaseDtoSchema.extend({
    type: z.literal(InvestmentTypeSchema.enum.SAVINGS_ACCOUNT),
    details: SavingsAccountDetailsDtoSchema,
  }),
])
export type CreateInvestmentDto = z.infer<typeof CreateInvestmentDtoSchema>
