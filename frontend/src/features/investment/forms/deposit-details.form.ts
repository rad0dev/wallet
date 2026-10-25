import { CreateDepositDetailsSchema } from '@wallet/contracts/investment'
import { z } from 'zod'

export const DepositDetailsFormSchema = CreateDepositDetailsSchema.extend({
  period: z
    .string()
    .transform(Number)
    .pipe(CreateDepositDetailsSchema.shape.period),
})
export type DepositDetailsFormValues = z.input<typeof DepositDetailsFormSchema>

export const depositDetailsDefaultValues: DepositDetailsFormValues = {
  amount: '',
  annualInterestRate: '',
  period: '',
  periodType: 'MONTHS',
  startDate: '',
}
