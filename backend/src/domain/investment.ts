import type { Wallet } from './wallet'

import { Decimal } from 'decimal.js'
import { utc } from '@date-fns/utc'
import {
  addDays,
  addMonths,
  addYears,
  compareAsc,
  differenceInCalendarDays,
  getDaysInMonth,
  isAfter,
  isBefore,
  isEqual,
  max,
  min,
  setDate,
  subDays,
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
  wallet: Pick<Wallet, 'id' | 'name'>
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
  balance: Decimal
  profit: Decimal
}

export type InvestmentWithSummary = Investment & {
  summary: InvestmentSummary
}

export type InvestmentSnapshot = {
  date: Date
  invested: Decimal
  balance: Decimal
  balanceWithAccruedInterest: Decimal
}

export type InvestmentChartDataPoint = InvestmentSummary & {
  date: Date
  returnRate: Decimal
}

function countNetInterest(grossInterest: Decimal) {
  const roundedGrossInterest = grossInterest.toDecimalPlaces(
    2,
    Decimal.ROUND_DOWN
  )
  const tax = roundedGrossInterest
    .times(CAPITAL_GAINS_TAX_RATE)
    .toDecimalPlaces(2, Decimal.ROUND_UP)

  return roundedGrossInterest.minus(tax)
}

function sortUniqueDates(dates: Date[]) {
  const sortedDates = dates.toSorted(compareAsc)

  return sortedDates.filter(
    (date, index) => index === 0 || !isEqual(date, sortedDates[index - 1])
  )
}

export function* savingsAccountSimulation(
  savingsAccount: SavingsAccount,
  asOf: Date,
  observationDates: Date[]
): Generator<InvestmentSnapshot> {
  const { capitalization, startDate } = savingsAccount.details
  const capitalizationDay = savingsAccount.details.capitalizationDay ?? 1
  const findNextCapitalizationDate = (date: Date) => {
    if (capitalization === 'DAILY') {
      return addDays(date, 1, { in: utc })
    }

    const findCapitalizationDateInMonth = (date: Date) =>
      setDate(
        date,
        Math.min(capitalizationDay, getDaysInMonth(date, { in: utc })),
        { in: utc }
      )
    const capitalizationDateThisMonth = findCapitalizationDateInMonth(date)

    if (isAfter(capitalizationDateThisMonth, date)) {
      return capitalizationDateThisMonth
    }

    return findCapitalizationDateInMonth(addMonths(date, 1, { in: utc }))
  }

  const rates = savingsAccount.details.rates.toSorted((a, b) =>
    compareAsc(a.validFrom, b.validFrom)
  )
  const transactions = savingsAccount.details.transactions.toSorted((a, b) =>
    compareAsc(a.date, b.date)
  )
  let simulationDate = startDate
  let nextCapitalizationDate = findNextCapitalizationDate(startDate)
  let currentInterestRate: Decimal | undefined
  let nextRateIndex = 0
  let nextTransactionIndex = 0
  let nextObservationIndex = 0
  let invested = new Decimal(0)
  let balance = new Decimal(0)
  let accruedInterest = new Decimal(0)

  const findNextSimulationDate = () => {
    const candidateDates = [
      nextCapitalizationDate,
      transactions[nextTransactionIndex]?.date,
      rates[nextRateIndex]?.validFrom,
      observationDates[nextObservationIndex],
    ].filter((date) => date !== undefined)

    return max([startDate, min(candidateDates)])
  }

  const countAccruedInterest = (from: Date, to: Date) => {
    if (!currentInterestRate || !isAfter(to, from)) {
      return new Decimal(0)
    }

    return balance
      .times(currentInterestRate)
      .dividedBy(100)
      .dividedBy(365)
      .times(differenceInCalendarDays(to, from, { in: utc }))
  }

  while (nextObservationIndex < observationDates.length) {
    const nextSimulationDate = findNextSimulationDate()

    if (isAfter(nextSimulationDate, asOf)) {
      return
    }

    accruedInterest = accruedInterest.plus(
      countAccruedInterest(simulationDate, nextSimulationDate)
    )
    simulationDate = nextSimulationDate

    if (!isAfter(nextCapitalizationDate, simulationDate)) {
      const netInterest = countNetInterest(accruedInterest)

      accruedInterest = new Decimal(0)
      balance = balance.plus(netInterest)
      nextCapitalizationDate = findNextCapitalizationDate(simulationDate)
    }

    while (
      nextTransactionIndex < transactions.length &&
      !isAfter(transactions[nextTransactionIndex].date, simulationDate)
    ) {
      const transaction = transactions[nextTransactionIndex]
      const transactionAmount =
        transaction.type === 'CONTRIBUTION'
          ? new Decimal(0).plus(transaction.amount)
          : new Decimal(0).minus(transaction.amount)

      invested = invested.plus(transactionAmount)
      balance = balance.plus(transactionAmount)
      nextTransactionIndex++
    }

    while (
      nextRateIndex < rates.length &&
      !isAfter(rates[nextRateIndex].validFrom, simulationDate)
    ) {
      currentInterestRate = rates[nextRateIndex].annualInterestRate
      nextRateIndex++
    }

    if (!isAfter(observationDates[nextObservationIndex], simulationDate)) {
      const dayAfterObservation = addDays(simulationDate, 1, { in: utc })
      const accruedInterestAtDayEnd = accruedInterest.plus(
        countAccruedInterest(simulationDate, dayAfterObservation)
      )
      const balanceWithAccruedInterest = balance.plus(
        countNetInterest(accruedInterestAtDayEnd)
      )
      nextObservationIndex++

      yield {
        date: simulationDate,
        invested,
        balance,
        balanceWithAccruedInterest,
      }
    }
  }
}

export function hasNegativeBalance(savingsAccount: SavingsAccount, asOf: Date) {
  const withdrawalDates = savingsAccount.details.transactions
    .filter((transaction) => transaction.type === 'WITHDRAWAL')
    .map((transaction) => transaction.date)
  const snapshots = savingsAccountSimulation(
    savingsAccount,
    asOf,
    sortUniqueDates(withdrawalDates)
  )

  for (const snapshot of snapshots) {
    if (snapshot.balance.lt(0)) {
      return true
    }
  }

  return false
}

export function countDepositMaturityDate(deposit: Deposit) {
  const { period, periodType, startDate } = deposit.details

  return periodType === 'DAYS'
    ? addDays(startDate, period, { in: utc })
    : periodType === 'MONTHS'
      ? addMonths(startDate, period, { in: utc })
      : addYears(startDate, period, { in: utc })
}

export function countDepositInterest(deposit: Deposit, asOf: Date) {
  const { amount, annualInterestRate, startDate } = deposit.details
  const maturityDate = countDepositMaturityDate(deposit)

  if (isBefore(asOf, maturityDate)) {
    return new Decimal(0)
  }

  return countNetInterest(
    amount
      .times(annualInterestRate)
      .dividedBy(100)
      .times(differenceInCalendarDays(maturityDate, startDate, { in: utc }))
      .dividedBy(365)
  )
}

export function* depositSimulation(
  deposit: Deposit,
  observationDates: Date[]
): Generator<InvestmentSnapshot> {
  const invested = deposit.details.amount

  for (const date of observationDates) {
    const interest = countDepositInterest(deposit, date)
    const balance = invested.plus(interest)

    yield {
      date,
      invested,
      balance,
      balanceWithAccruedInterest: balance,
    }
  }
}

function simulateInvestment(
  investment: Investment,
  asOf: Date,
  observationDates: Date[]
) {
  if (investment.type === 'DEPOSIT') {
    return depositSimulation(investment, observationDates)
  }

  return savingsAccountSimulation(investment, asOf, observationDates)
}

export function summarizeInvestment(
  investment: Investment,
  asOf: Date
): InvestmentWithSummary {
  const [investmentNow] = simulateInvestment(investment, asOf, [asOf])
  const invested = investmentNow?.invested ?? new Decimal(0)
  const balance = investmentNow?.balance ?? new Decimal(0)

  return {
    ...investment,
    summary: {
      invested,
      balance,
      profit: balance.minus(invested),
    },
  }
}

export function prepareInvestmentChartData(
  investment: Investment,
  asOf: Date
): InvestmentChartDataPoint[] {
  const findChartDates = () => {
    const { startDate } = investment.details
    const maxPointCount = 50
    const days = differenceInCalendarDays(asOf, startDate, { in: utc })

    if (days < 0) {
      return []
    }

    if (days < maxPointCount) {
      return Array.from({ length: days + 1 }, (_, index) =>
        addDays(startDate, index, { in: utc })
      )
    }

    const daysBetweenPoints = days / (maxPointCount - 1)

    return Array.from({ length: maxPointCount }, (_, index) =>
      addDays(startDate, Math.round(index * daysBetweenPoints), { in: utc })
    )
  }
  const findDayBeforeTransactionDates = () => {
    if (investment.type === 'DEPOSIT') {
      return []
    }

    return investment.details.transactions
      .map((transaction) => subDays(transaction.date, 1, { in: utc }))
      .filter((date) => !isBefore(date, investment.details.startDate))
  }

  const chartDates = findChartDates()
  const chartDateTimes = new Set(chartDates.map((date) => date.getTime()))
  const observationDates = sortUniqueDates([
    ...chartDates,
    ...findDayBeforeTransactionDates(),
  ])
  const investmentSimulation = simulateInvestment(
    investment,
    asOf,
    observationDates
  )
  const chartData: InvestmentChartDataPoint[] = []
  let returnFactor = new Decimal(1)
  let previousBalanceWithAccruedInterest = new Decimal(0)
  let previousInvested = new Decimal(0)

  for (const {
    date,
    invested,
    balance,
    balanceWithAccruedInterest,
  } of investmentSimulation) {
    const transactionsAmount = invested.minus(previousInvested)
    const startBalanceWithAccruedInterest =
      previousBalanceWithAccruedInterest.plus(transactionsAmount)

    if (startBalanceWithAccruedInterest.gt(0)) {
      returnFactor = returnFactor
        .times(balanceWithAccruedInterest)
        .dividedBy(startBalanceWithAccruedInterest)
    }

    previousBalanceWithAccruedInterest = balanceWithAccruedInterest
    previousInvested = invested

    if (chartDateTimes.has(date.getTime())) {
      chartData.push({
        date,
        invested,
        balance,
        profit: balance.minus(invested),
        returnRate: returnFactor.minus(1).times(100).toDecimalPlaces(4),
      })
    }
  }

  return chartData
}
