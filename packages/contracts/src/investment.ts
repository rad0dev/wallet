import { z } from 'zod'
import {
  AmountCodec,
  CalendarDateCodec,
  DecimalCodec,
  InterestRateCodec,
  TimestampCodec,
} from './codecs'

export const InvestmentTypeSchema = z.enum([
  'DEPOSIT',
  'SAVINGS_ACCOUNT',
  'GOVERNMENT_BOND',
])
export type InvestmentType = z.output<typeof InvestmentTypeSchema>

export const InvestmentNameSchema = z
  .string()
  .trim()
  .min(3, 'Must be at least 3 characters')

export const DepositPeriodTypeSchema = z.enum(['DAYS', 'MONTHS', 'YEARS'])
export type DepositPeriodType = z.output<typeof DepositPeriodTypeSchema>

export const SavingsAccountCapitalizationSchema = z.enum(['DAILY', 'MONTHLY'])
export type SavingsAccountCapitalization = z.output<
  typeof SavingsAccountCapitalizationSchema
>

export const GovernmentBondKindSchema = z.enum([
  'OTS',
  'ROR',
  'DOR',
  'TOS',
  'COI',
  'EDO',
])
export type GovernmentBondKind = z.output<typeof GovernmentBondKindSchema>

export const GOVERNMENT_BOND_INTEREST_PERIOD_MONTHS: Record<
  GovernmentBondKind,
  number
> = {
  OTS: 3,
  ROR: 1,
  DOR: 1,
  TOS: 12,
  COI: 12,
  EDO: 12,
}

export const GOVERNMENT_BOND_INTEREST_PERIOD_COUNT: Record<
  GovernmentBondKind,
  number
> = {
  OTS: 1,
  ROR: 12,
  DOR: 24,
  TOS: 3,
  COI: 4,
  EDO: 10,
}

export const GOVERNMENT_BOND_FLOATING_RATE_TYPES: GovernmentBondKind[] = [
  'ROR',
  'DOR',
  'COI',
  'EDO',
]

export const SavingsAccountTransactionTypeSchema = z.enum([
  'CONTRIBUTION',
  'WITHDRAWAL',
])
export type SavingsAccountTransactionType = z.output<
  typeof SavingsAccountTransactionTypeSchema
>

export const DepositDetailsSchema = z.object({
  amount: AmountCodec,
  annualInterestRate: InterestRateCodec,
  period: z
    .number('Must be a number')
    .int('Must be a whole number')
    .positive('Must be greater than 0'),
  periodType: DepositPeriodTypeSchema,
  startDate: CalendarDateCodec,
})

export const CreateDepositDetailsSchema = DepositDetailsSchema

const SavingsAccountCapitalizationDaySchema = z
  .number('Must specify the day of the month')
  .int('Must specify the day of the month')
  .min(1, 'Must specify the day of the month')
  .max(31, 'Must specify the day of the month')
  .nullable()

const SavingsAccountRateSchema = z.object({
  annualInterestRate: InterestRateCodec,
  validFrom: CalendarDateCodec,
})

const SavingsAccountRatesSchema = z
  .array(SavingsAccountRateSchema)
  .min(1, 'Must have at least one rate')
  .superRefine(
    (rates, ctx) => {
      rates.forEach((rate, i) => {
        if (i && rate.validFrom.getTime() <= rates[i - 1].validFrom.getTime()) {
          ctx.addIssue({
            code: 'custom',
            message: 'Dates must be chronological',
            path: [i, 'validFrom'],
          })
        }
      })
    },
    { when: (payload) => payload.issues.length === 0 }
  )

const SavingsAccountTransactionSchema = z.object({
  type: SavingsAccountTransactionTypeSchema,
  amount: AmountCodec,
  date: CalendarDateCodec,
})

export const SavingsAccountDetailsSchema = z.object({
  capitalization: SavingsAccountCapitalizationSchema,
  capitalizationDay: SavingsAccountCapitalizationDaySchema,
  startDate: CalendarDateCodec,
  rates: SavingsAccountRatesSchema,
  transactions: z.array(SavingsAccountTransactionSchema),
})

export const CreateSavingsAccountDetailsSchema =
  SavingsAccountDetailsSchema.omit({
    transactions: true,
  }).extend({
    capitalizationDay: SavingsAccountCapitalizationDaySchema.default(null),
  })

export const GovernmentBondDetailsSchema = z.object({
  kind: GovernmentBondKindSchema,
  quantity: z
    .number('Must be a number')
    .int('Must be a whole number')
    .positive('Must be greater than 0'),
  startDate: CalendarDateCodec,
  annualInterestRates: z
    .array(InterestRateCodec)
    .min(1, 'Must have at least one rate'),
})

export function validateGovernmentBondInterestRates(
  details: Pick<
    z.output<typeof GovernmentBondDetailsSchema>,
    'kind' | 'annualInterestRates'
  >,
  ctx: z.RefinementCtx
) {
  if (
    !GOVERNMENT_BOND_FLOATING_RATE_TYPES.includes(details.kind) &&
    details.annualInterestRates.length !== 1
  ) {
    ctx.addIssue({
      code: 'custom',
      message: 'Must have exactly one rate',
      path: ['annualInterestRates'],
    })
  }
}

export const CreateGovernmentBondDetailsSchema =
  GovernmentBondDetailsSchema.superRefine(validateGovernmentBondInterestRates, {
    when: (payload) => payload.issues.length === 0,
  })

export const CreateInvestmentSchema = z.discriminatedUnion('type', [
  z.object({
    name: InvestmentNameSchema,
    type: z.literal(InvestmentTypeSchema.enum.DEPOSIT),
    details: CreateDepositDetailsSchema,
  }),
  z.object({
    name: InvestmentNameSchema,
    type: z.literal(InvestmentTypeSchema.enum.SAVINGS_ACCOUNT),
    details: CreateSavingsAccountDetailsSchema,
  }),
  z.object({
    name: InvestmentNameSchema,
    type: z.literal(InvestmentTypeSchema.enum.GOVERNMENT_BOND),
    details: CreateGovernmentBondDetailsSchema,
  }),
])
export type CreateInvestmentDto = z.input<typeof CreateInvestmentSchema>
export type CreateInvestment = z.output<typeof CreateInvestmentSchema>

export const UpdateInvestmentSchema = CreateInvestmentSchema
export type UpdateInvestmentDto = z.input<typeof UpdateInvestmentSchema>
export type UpdateInvestment = z.output<typeof UpdateInvestmentSchema>

const InvestmentBaseShape = {
  id: z.string(),
  wallet: z.object({
    id: z.string(),
    name: z.string(),
  }),
  name: z.string(),
  createdAt: TimestampCodec,
  summary: z.object({
    invested: DecimalCodec,
    balance: DecimalCodec,
    profit: DecimalCodec,
  }),
}

export const InvestmentSchema = z.discriminatedUnion('type', [
  z.object({
    ...InvestmentBaseShape,
    type: z.literal(InvestmentTypeSchema.enum.DEPOSIT),
    details: DepositDetailsSchema,
  }),
  z.object({
    ...InvestmentBaseShape,
    type: z.literal(InvestmentTypeSchema.enum.SAVINGS_ACCOUNT),
    details: SavingsAccountDetailsSchema,
  }),
  z.object({
    ...InvestmentBaseShape,
    type: z.literal(InvestmentTypeSchema.enum.GOVERNMENT_BOND),
    details: GovernmentBondDetailsSchema,
  }),
])
export type InvestmentDto = z.input<typeof InvestmentSchema>
export type Investment = z.output<typeof InvestmentSchema>

export const CreateSavingsAccountTransactionSchema = z.object({
  type: SavingsAccountTransactionTypeSchema,
  amount: AmountCodec,
  date: CalendarDateCodec,
})

export const CreateInvestmentTransactionSchema =
  CreateSavingsAccountTransactionSchema
export type CreateInvestmentTransactionDto = z.input<
  typeof CreateInvestmentTransactionSchema
>
export type CreateInvestmentTransaction = z.output<
  typeof CreateInvestmentTransactionSchema
>

export const InvestmentTransactionSchema = CreateInvestmentTransactionSchema
export type InvestmentTransactionDto = z.input<
  typeof InvestmentTransactionSchema
>
export type InvestmentTransaction = z.output<typeof InvestmentTransactionSchema>

export const InvestmentChartDataPointSchema = z.object({
  date: CalendarDateCodec,
  invested: DecimalCodec,
  balance: DecimalCodec,
  profit: DecimalCodec,
  returnRate: DecimalCodec,
})

export const InvestmentChartDataSchema = z.array(InvestmentChartDataPointSchema)
export type InvestmentChartDataDto = z.input<typeof InvestmentChartDataSchema>
export type InvestmentChartData = z.output<typeof InvestmentChartDataSchema>
