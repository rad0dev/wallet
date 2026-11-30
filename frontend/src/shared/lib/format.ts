import type { Decimal } from 'decimal.js'

const moneyFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
})

const percentFormat = new Intl.NumberFormat('pl-PL', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatMoney(amount: Decimal) {
  return moneyFormat.format(amount.toNumber())
}

export function formatPercent(rate: Decimal) {
  return percentFormat.format(rate.dividedBy(100).toNumber())
}
