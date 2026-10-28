import { CreateInvestmentTransactionSchema } from '@wallet/contracts/investment'
import { z } from 'zod'

export const InvestmentTransactionFormSchema = CreateInvestmentTransactionSchema

export type InvestmentTransactionFormValues = z.input<
  typeof InvestmentTransactionFormSchema
>

export const investmentTransactionDefaultValues: InvestmentTransactionFormValues =
  {
    type: 'CONTRIBUTION',
    amount: '',
    date: '',
  }
