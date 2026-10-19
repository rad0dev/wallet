import type { Wallet, WalletDto } from '@/features/wallet/schemas/wallet.schema'

import { WalletSchema } from '@/features/wallet/schemas/wallet.schema'
import { api } from '@/shared/lib/axios'

export async function fetchWallets() {
  const { data } = await api.get<WalletDto[]>('/wallets')

  return WalletSchema.array().parse(data)
}

export async function fetchWallet(id: Wallet['id']) {
  const { data } = await api.get<WalletDto>(`/wallets/${id}`)

  return WalletSchema.parse(data)
}

export function createWallet(name: Wallet['name']) {
  return api.post('/wallets', { name })
}

export function deleteWallet(id: Wallet['id']) {
  return api.delete(`/wallets/${id}`)
}
