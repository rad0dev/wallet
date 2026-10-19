import { z } from 'zod'

export const WalletDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
})
export type WalletDto = z.infer<typeof WalletDtoSchema>

export const WalletSchema = WalletDtoSchema
export type Wallet = z.infer<typeof WalletSchema>
