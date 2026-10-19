import { Decimal } from 'decimal.js'
import { z } from 'zod'

import { PositiveDecimalStringSchema } from '@/shared/schemas/decimal.schema'

export const SavingsAccountDetailsDtoSchema = z.object({
  amount: PositiveDecimalStringSchema,
  annualInterestRate: PositiveDecimalStringSchema,
  startDate: z.iso.date(),
})
export type SavingsAccountDetailsDto = z.infer<
  typeof SavingsAccountDetailsDtoSchema
>

export const SavingsAccountDetailsSchema =
  SavingsAccountDetailsDtoSchema.transform((dto) => ({
    ...dto,
    amount: new Decimal(dto.amount),
    annualInterestRate: new Decimal(dto.annualInterestRate),
    startDate: new Date(dto.startDate),
  }))
export type SavingsAccountDetails = z.infer<typeof SavingsAccountDetailsSchema>

export const SavingsAccountDetailsFormSchema = SavingsAccountDetailsDtoSchema
export type SavingsAccountDetailsFormValues = z.input<
  typeof SavingsAccountDetailsFormSchema
>
