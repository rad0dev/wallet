import type { InvestmentDetailsFormValues } from '@/features/investment/schemas/investment-details.schema'
import type { InvestmentType } from '@/features/investment/schemas/investment.schema'

import { z } from 'zod'

import { InvestmentDetailsFormSchemas } from '@/features/investment/schemas/investment-details.schema'
import {
  CreateInvestmentDtoSchema,
  InvestmentTypeSchema,
} from '@/features/investment/schemas/investment.schema'

export const InvestmentGeneralFormSchema = z.object({
  name: z.string().trim().min(3),
  type: InvestmentTypeSchema,
})
export type InvestmentGeneralFormValues = z.input<
  typeof InvestmentGeneralFormSchema
>

export function getDetailsIssues(
  type: InvestmentType,
  details: InvestmentDetailsFormValues
) {
  const result = InvestmentDetailsFormSchemas[type].safeParse(details[type])
  return (result.error?.issues ?? []).map((issue) => ({
    path: [type, ...issue.path],
    message: issue.message,
  }))
}

export const CreateInvestmentFormSchema = z
  .object({
    general: InvestmentGeneralFormSchema,
    details: z.custom<InvestmentDetailsFormValues>(),
  })
  .superRefine(({ general, details }, ctx) => {
    getDetailsIssues(general.type, details).forEach((issue) =>
      ctx.addIssue({
        code: 'custom',
        message: issue.message,
        path: ['details', ...issue.path],
      })
    )
  })
  .transform(({ general, details }) => ({
    ...general,
    details: InvestmentDetailsFormSchemas[general.type].parse(
      details[general.type]
    ),
  }))
  .pipe(CreateInvestmentDtoSchema)
export type CreateInvestmentFormValues = z.input<
  typeof CreateInvestmentFormSchema
>
