import { z } from 'zod'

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
