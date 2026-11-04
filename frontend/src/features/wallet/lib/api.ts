import type {
  CreateWallet,
  Wallet,
  WalletDto,
  WalletWithSummaryDto,
} from '@wallet/contracts/wallet'

import {
  CreateWalletSchema,
  WalletSchema,
  WalletWithSummarySchema,
} from '@wallet/contracts/wallet'

import { api } from '@/shared/lib/axios'

export async function fetchWallets() {
  const { data } = await api.get<WalletDto[]>('/wallets')

  return WalletSchema.array().decode(data)
}

export async function fetchWallet(id: Wallet['id']) {
  const { data } = await api.get<WalletWithSummaryDto>(`/wallets/${id}`)

  return WalletWithSummarySchema.decode(data)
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
