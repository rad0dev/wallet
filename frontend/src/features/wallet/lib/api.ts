import type { CreateWallet, Wallet, WalletDto } from '@wallet/contracts/wallet'

import { CreateWalletSchema, WalletSchema } from '@wallet/contracts/wallet'

import { api } from '@/shared/lib/axios'

export async function fetchWallets() {
  const { data } = await api.get<WalletDto[]>('/wallets')

  return WalletSchema.array().decode(data)
}

export async function fetchWallet(id: Wallet['id']) {
  const { data } = await api.get<WalletDto>(`/wallets/${id}`)

  return WalletSchema.decode(data)
}

export async function createWallet(wallet: CreateWallet) {
  const { data } = await api.post<{ data: WalletDto }>(
    '/wallets',
    CreateWalletSchema.encode(wallet)
  )

  return WalletSchema.decode(data.data)
}

export function deleteWallet(id: Wallet['id']) {
  return api.delete(`/wallets/${id}`)
}
