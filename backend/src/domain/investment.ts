import { Decimal } from 'decimal.js'
import { utc } from '@date-fns/utc'
import {
  addDays,
  addMonths,
  addYears,
  compareAsc,
  differenceInCalendarDays,
  getDate,
  getDaysInMonth,
  isAfter,
  isBefore,
} from 'date-fns'

const CAPITAL_GAINS_TAX_RATE = new Decimal('0.19')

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

export type UpdatedInvestment = NewInvestmentVariant & {
  id: string
  walletId: string
  name: string
}

export type Deposit = Extract<Investment, { type: 'DEPOSIT' }>

export type SavingsAccount = Extract<Investment, { type: 'SAVINGS_ACCOUNT' }>

export type NewInvestmentTransaction = NewSavingsAccountTransaction

export type InvestmentSummary = {
  invested: Decimal
  interest: Decimal
  balance: Decimal
  interestRate: Decimal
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

export function countSavingsAccountInterest(
  savingsAccount: SavingsAccount,
  asOf: Date
) {
  const isCapitalizationDay = (date: Date) => {
    if (savingsAccount.details.capitalization === 'DAILY') {
      return true
    }

    const capitalizationDay = Math.min(
      savingsAccount.details.capitalizationDay ?? 1,
      getDaysInMonth(date, { in: utc })
    )

    return getDate(date, { in: utc }) === capitalizationDay
  }

  const startDate = savingsAccount.details.startDate
  const rates = savingsAccount.details.rates.toSorted((a, b) =>
    compareAsc(a.validFrom, b.validFrom)
  )
  const transactions = savingsAccount.details.transactions.toSorted((a, b) =>
    compareAsc(a.date, b.date)
  )
  let accDate = startDate
  let accBalance = new Decimal(0)
  let accInterest = new Decimal(0)
  let accAccrued = new Decimal(0)
  let transactionIndex = 0

  if (!rates.length) {
    return new Decimal(0)
  }

  while (!isAfter(accDate, asOf)) {
    if (isCapitalizationDay(accDate)) {
      const grossInterest = accAccrued.toDecimalPlaces(2, Decimal.ROUND_DOWN)
      const tax = grossInterest
        .times(CAPITAL_GAINS_TAX_RATE)
        .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)

      accAccrued = new Decimal(0)
      accInterest = accInterest.plus(grossInterest.minus(tax))
      accBalance = accBalance.plus(grossInterest.minus(tax))
    }

    while (
      transactionIndex < transactions.length &&
      !isAfter(transactions[transactionIndex].date, accDate)
    ) {
      const transaction = transactions[transactionIndex]
      accBalance =
        transaction.type === 'CONTRIBUTION'
          ? accBalance.plus(transaction.amount)
          : accBalance.minus(transaction.amount)
      transactionIndex++
    }

    const rate = rates.findLast((rate) => !isAfter(rate.validFrom, accDate))

    if (rate) {
      accAccrued = accAccrued.plus(
        accBalance.times(rate.annualInterestRate).dividedBy(100).dividedBy(365)
      )
    }

    accDate = addDays(accDate, 1, { in: utc })
  }

  return accInterest
}

export function countSavingsAccountInterestRate(
  savingsAccount: SavingsAccount,
  asOf: Date
) {
  const rate = savingsAccount.details.rates
    .toSorted((a, b) => compareAsc(a.validFrom, b.validFrom))
    .findLast((rate) => !isAfter(rate.validFrom, asOf))

  return rate?.annualInterestRate ?? new Decimal(0)
}

export function countDepositMaturityDate(deposit: Deposit) {
  const { period, periodType, startDate } = deposit.details

  return periodType === 'DAYS'
    ? addDays(startDate, period, { in: utc })
    : periodType === 'MONTHS'
      ? addMonths(startDate, period, { in: utc })
      : addYears(startDate, period, { in: utc })
}

export function countDepositInterestRate(deposit: Deposit, asOf: Date) {
  return isBefore(asOf, countDepositMaturityDate(deposit))
    ? deposit.details.annualInterestRate
    : new Decimal(0)
}

export function countDepositInterest(deposit: Deposit, asOf: Date) {
  const { amount, annualInterestRate, startDate } = deposit.details
  const maturityDate = countDepositMaturityDate(deposit)

  if (isBefore(asOf, maturityDate)) {
    return new Decimal(0)
  }

  const grossInterest = amount
    .times(annualInterestRate)
    .dividedBy(100)
    .times(differenceInCalendarDays(maturityDate, startDate, { in: utc }))
    .dividedBy(365)
    .toDecimalPlaces(2, Decimal.ROUND_DOWN)
  const tax = grossInterest
    .times(CAPITAL_GAINS_TAX_RATE)
    .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)

  return grossInterest.minus(tax)
}

export function summarizeInvestment(
  investment: Investment,
  asOf: Date
): InvestmentWithSummary {
  switch (investment.type) {
    case 'DEPOSIT': {
      const invested = investment.details.amount
      const interest = countDepositInterest(investment, asOf)

      return {
        ...investment,
        summary: {
          invested,
          interest,
          balance: invested.plus(interest),
          interestRate: countDepositInterestRate(investment, asOf),
        },
      }
    }
    case 'SAVINGS_ACCOUNT': {
      const invested = countSavingsAccountInvested(
        investment.details.transactions.filter(
          (transaction) => !isAfter(transaction.date, asOf)
        )
      )
      const interest = countSavingsAccountInterest(investment, asOf)

      return {
        ...investment,
        summary: {
          invested,
          interest,
          balance: invested.plus(interest),
          interestRate: countSavingsAccountInterestRate(investment, asOf),
        },
      }
    }
  }
}
