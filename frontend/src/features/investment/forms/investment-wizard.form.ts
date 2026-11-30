import type {
  CreateInvestment,
  InvestmentType,
} from '@wallet/contracts/investment'

import { formOptions } from '@tanstack/react-form'
import {
  InvestmentNameSchema,
  InvestmentTypeSchema,
} from '@wallet/contracts/investment'
import { z } from 'zod'

import {
  depositDetailsDefaultValues,
  DepositDetailsFormSchema,
} from './deposit-details.form'
import {
  governmentBondDetailsDefaultValues,
  GovernmentBondDetailsFormSchema,
} from './government-bond-details.form'
import {
  savingsAccountDetailsDefaultValues,
  SavingsAccountDetailsFormSchema,
} from './savings-account-details.form'

const InvestmentDetailsFormSchemas = {
  DEPOSIT: DepositDetailsFormSchema,
  SAVINGS_ACCOUNT: SavingsAccountDetailsFormSchema,
  GOVERNMENT_BOND: GovernmentBondDetailsFormSchema,
} satisfies Record<InvestmentType, z.ZodType>

export type InvestmentDetailsFormValues = {
  [K in InvestmentType]: z.input<(typeof InvestmentDetailsFormSchemas)[K]>
}

const detailsDefaultValues: InvestmentDetailsFormValues = {
  DEPOSIT: depositDetailsDefaultValues,
  SAVINGS_ACCOUNT: savingsAccountDetailsDefaultValues,
  GOVERNMENT_BOND: governmentBondDetailsDefaultValues,
}

export const InvestmentGeneralFormSchema = z.object({
  name: InvestmentNameSchema,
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

function toCreateInvestment({
  general,
  details,
}: {
  general: z.output<typeof InvestmentGeneralFormSchema>
  details: InvestmentDetailsFormValues
}): CreateInvestment {
  switch (general.type) {
    case 'DEPOSIT':
      return {
        name: general.name,
        type: 'DEPOSIT',
        details: InvestmentDetailsFormSchemas.DEPOSIT.parse(details.DEPOSIT),
      }
    case 'SAVINGS_ACCOUNT':
      return {
        name: general.name,
        type: 'SAVINGS_ACCOUNT',
        details: InvestmentDetailsFormSchemas.SAVINGS_ACCOUNT.parse(
          details.SAVINGS_ACCOUNT
        ),
      }
    case 'GOVERNMENT_BOND':
      return {
        name: general.name,
        type: 'GOVERNMENT_BOND',
        details: InvestmentDetailsFormSchemas.GOVERNMENT_BOND.parse(
          details.GOVERNMENT_BOND
        ),
      }
  }
}

export const InvestmentWizardFormSchema = z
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
  .transform(toCreateInvestment)
export type InvestmentWizardFormValues = z.input<
  typeof InvestmentWizardFormSchema
>

const defaultValues: InvestmentWizardFormValues = {
  general: { name: '', type: 'DEPOSIT' },
  details: detailsDefaultValues,
}

export const investmentWizardFormOptions = formOptions({ defaultValues })
