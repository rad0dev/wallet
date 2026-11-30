import { z } from 'zod'
import { DecimalCodec } from './codecs'
import { InvestmentSchema } from './investment'

export const WalletNameSchema = z
  .string()
  .trim()
  .min(1, 'Must specify the wallet name')

export const CreateWalletSchema = z.object({
  name: WalletNameSchema,
})
export type CreateWalletDto = z.input<typeof CreateWalletSchema>
export type CreateWallet = z.output<typeof CreateWalletSchema>

export const WalletSchema = z.object({
  id: z.string(),
  name: z.string(),
})
export type WalletDto = z.input<typeof WalletSchema>
export type Wallet = z.output<typeof WalletSchema>

export const WalletWithSummarySchema = WalletSchema.extend({
  summary: z.object({
    invested: DecimalCodec,
    balance: DecimalCodec,
    profit: DecimalCodec,
  }),
})
export type WalletWithSummaryDto = z.input<typeof WalletWithSummarySchema>
export type WalletWithSummary = z.output<typeof WalletWithSummarySchema>

export const WalletWithInvestmentsSchema = WalletWithSummarySchema.extend({
  investments: z.array(InvestmentSchema),
})
export type WalletWithInvestmentsDto = z.input<
  typeof WalletWithInvestmentsSchema
>
export type WalletWithInvestments = z.output<typeof WalletWithInvestmentsSchema>

export const WalletsSummarySchema = z.object({
  balance: DecimalCodec,
})
export type WalletsSummaryDto = z.input<typeof WalletsSummarySchema>
export type WalletsSummary = z.output<typeof WalletsSummarySchema>
