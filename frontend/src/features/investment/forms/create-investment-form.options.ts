import type { CreateInvestmentFormValues } from '@/features/investment/schemas/create-investment-form.schema'
import type { InvestmentDetailsFormValues } from '@/features/investment/schemas/investment-details.schema'

import { formOptions } from '@tanstack/react-form'

const detailsDefaults: InvestmentDetailsFormValues = {
  DEPOSIT: {
    amount: '',
    annualInterestRate: '',
    period: '',
    periodType: 'MONTHS',
    startDate: '',
  },
  SAVINGS_ACCOUNT: {
    amount: '',
    annualInterestRate: '',
    startDate: '',
  },
}

const defaultValues: CreateInvestmentFormValues = {
  general: { name: '', type: 'DEPOSIT' },
  details: detailsDefaults,
}

export const createInvestmentFormOptions = formOptions({ defaultValues })
