import { Decimal } from 'decimal.js'
import { z } from 'zod'

const positiveDecimalCodec = (integerDigits: number, decimalPlaces: number) =>
  z.codec(
    z.string().regex(/^\d+(\.\d+)?$/, 'Must be a positive number'),
    z
      .instanceof(Decimal)
      .refine((value) => value.gt(0), 'Must be a positive number')
      .refine(
        (value) => value.decimalPlaces() <= decimalPlaces,
        `Must have at most ${decimalPlaces} decimal places`
      )
      .refine(
        (value) => value.lt(new Decimal(10).pow(integerDigits)),
        `Must have at most ${integerDigits} digits before the decimal point`
      ),
    {
      decode: (value) => new Decimal(value),
      encode: (value) => value.toFixed(),
    }
  )

export const AmountCodec = positiveDecimalCodec(12, 2)

export const InterestRateCodec = positiveDecimalCodec(3, 2)

export const DecimalCodec = z.codec(
  z.string().regex(/^-?\d+(\.\d+)?$/, 'Must be a number'),
  z.instanceof(Decimal),
  {
    decode: (value) => new Decimal(value),
    encode: (value) => value.toFixed(),
  }
)

export const MIN_CALENDAR_DATE = new Date('2004-01-01')

export const CalendarDateCodec = z.codec(
  z.iso.date('Must be a valid date (YYYY-MM-DD)'),
  z
    .date()
    .min(
      MIN_CALENDAR_DATE,
      `Must be on or after ${MIN_CALENDAR_DATE.toISOString().slice(0, 10)}`
    ),
  {
    decode: (value) => new Date(value),
    encode: (value) => value.toISOString().slice(0, 10),
  }
)

export const TimestampCodec = z.codec(z.iso.datetime(), z.date(), {
  decode: (value) => new Date(value),
  encode: (value) => value.toISOString(),
})
