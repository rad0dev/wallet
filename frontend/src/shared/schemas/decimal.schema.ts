import { Decimal } from 'decimal.js'
import { z } from 'zod'

export const PositiveDecimalStringSchema = z.string().refine((value) => {
  try {
    return new Decimal(value).gt(0)
  } catch {
    return false
  }
}, 'Must be a positive number')
