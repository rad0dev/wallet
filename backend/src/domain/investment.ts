import { Decimal } from 'decimal.js'

export type SavingsAccountTransaction = {
  type: 'CONTRIBUTION' | 'WITHDRAWAL'
  amount: Decimal
  date: Date
}

export type NewSavingsAccountTransaction = SavingsAccountTransaction & {
  investmentId: string
}

export type DepositDetails = {
  amount: Decimal
  annualInterestRate: Decimal
  period: number
  periodType: 'DAYS' | 'MONTHS' | 'YEARS'
  startDate: Date
}

export type NewDepositDetails = DepositDetails

export type SavingsAccountDetails = {
  capitalization: 'DAILY' | 'MONTHLY'
  capitalizationDay: number | null
  startDate: Date
  rates: { annualInterestRate: Decimal; validFrom: Date }[]
  transactions: SavingsAccountTransaction[]
}

export type NewSavingsAccountDetails = Omit<
  SavingsAccountDetails,
  'transactions'
>

export type InvestmentVariant =
  | { type: 'DEPOSIT'; details: DepositDetails }
  | { type: 'SAVINGS_ACCOUNT'; details: SavingsAccountDetails }

export type NewInvestmentVariant =
  | { type: 'DEPOSIT'; details: NewDepositDetails }
  | { type: 'SAVINGS_ACCOUNT'; details: NewSavingsAccountDetails }

export type Investment = InvestmentVariant & {
  id: string
  walletId: string
  name: string
  createdAt: Date
}

export type NewInvestment = NewInvestmentVariant & {
  walletId: string
  name: string
}

export type SavingsAccount = Extract<Investment, { type: 'SAVINGS_ACCOUNT' }>

export type NewInvestmentTransaction = NewSavingsAccountTransaction

export type InvestmentSummary = {
  invested: Decimal
}

export type InvestmentWithSummary = Investment & {
  summary: InvestmentSummary
}

export function countSavingsAccountInvested(
  transactions: SavingsAccountTransaction[]
) {
  let invested = new Decimal(0)
  transactions.forEach((transaction) => {
    invested =
      transaction.type === 'CONTRIBUTION'
        ? invested.plus(transaction.amount)
        : invested.minus(transaction.amount)
  })
  return invested
}

export function summarizeInvestment(
  investment: Investment
): InvestmentWithSummary {
  switch (investment.type) {
    case 'DEPOSIT':
      return {
        ...investment,
        summary: {
          invested: investment.details.amount,
        },
      }
    case 'SAVINGS_ACCOUNT':
      return {
        ...investment,
        summary: {
          invested: countSavingsAccountInvested(
            investment.details.transactions
          ),
        },
      }
  }
}
