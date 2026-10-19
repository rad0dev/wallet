import type { Decimal } from 'decimal.js'

const moneyFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
})

export function formatMoney(amount: Decimal) {
  return moneyFormat.format(amount.toNumber())
}
