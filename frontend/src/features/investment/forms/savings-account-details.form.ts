import { CreateSavingsAccountDetailsSchema } from '@wallet/contracts/investment'
import { z } from 'zod'

// import { DateStringSchema } from '@/shared/schemas/date.schema'

export const SavingsAccountDetailsFormSchema =
  CreateSavingsAccountDetailsSchema.extend({
    capitalizationDay: z
      .string()
      .transform(Number)
      .nullish()
      .pipe(CreateSavingsAccountDetailsSchema.shape.capitalizationDay),
  })
export type SavingsAccountDetailsFormValues = z.input<
  typeof SavingsAccountDetailsFormSchema
>

export const savingsAccountDetailsDefaultValues: SavingsAccountDetailsFormValues =
  {
    capitalization: 'MONTHLY',
    capitalizationDay: undefined,
    startDate: '',
    rates: [
      {
        validFrom: '',
        annualInterestRate: '',
      },
    ],
  }
