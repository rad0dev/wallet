import {
  GovernmentBondDetailsSchema,
  validateGovernmentBondInterestRates,
} from '@wallet/contracts/investment'
import { z } from 'zod'

export const GovernmentBondDetailsFormSchema =
  GovernmentBondDetailsSchema.extend({
    quantity: z
      .string()
      .transform(Number)
      .pipe(GovernmentBondDetailsSchema.shape.quantity),
  }).superRefine(validateGovernmentBondInterestRates, {
    when: (payload) => payload.issues.length === 0,
  })
export type GovernmentBondDetailsFormValues = z.input<
  typeof GovernmentBondDetailsFormSchema
>

export const governmentBondDetailsDefaultValues: GovernmentBondDetailsFormValues =
  {
    kind: 'TOS',
    quantity: '',
    startDate: '',
    annualInterestRates: [''],
  }
