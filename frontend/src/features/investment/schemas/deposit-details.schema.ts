import { Decimal } from 'decimal.js'
import { z } from 'zod'

import { PositiveDecimalStringSchema } from '@/shared/schemas/decimal.schema'

export const DepositPeriodTypeSchema = z.enum(['DAYS', 'MONTHS', 'YEARS'])
export type DepositPeriodType = z.infer<typeof DepositPeriodTypeSchema>

export const DepositDetailsDtoSchema = z.object({
  amount: PositiveDecimalStringSchema,
  annualInterestRate: PositiveDecimalStringSchema,
  period: z
    .number('Must be a number')
    .int('Must be a whole number')
    .positive('Must be greater than 0'),
  periodType: DepositPeriodTypeSchema,
  startDate: z.iso.date(),
})
export type DepositDetailsDto = z.infer<typeof DepositDetailsDtoSchema>

export const DepositDetailsSchema = DepositDetailsDtoSchema.transform(
  (dto) => ({
    ...dto,
    amount: new Decimal(dto.amount),
    annualInterestRate: new Decimal(dto.annualInterestRate),
    startDate: new Date(dto.startDate),
  })
)
export type DepositDetails = z.infer<typeof DepositDetailsSchema>

export const DepositDetailsFormSchema = DepositDetailsDtoSchema.extend({
  period: z
    .string()
    .transform(Number)
    .pipe(DepositDetailsDtoSchema.shape.period),
})
export type DepositDetailsFormValues = z.input<typeof DepositDetailsFormSchema>
