import type { AsOfQuery } from '@wallet/contracts/query'
import type {
  CreateWallet,
  Wallet,
  WalletDto,
  WalletsSummaryDto,
  WalletWithInvestmentsDto,
  WalletWithSummaryDto,
} from '@wallet/contracts/wallet'

import { AsOfQuerySchema } from '@wallet/contracts/query'
import {
  CreateWalletSchema,
  WalletSchema,
  WalletsSummarySchema,
  WalletWithInvestmentsSchema,
  WalletWithSummarySchema,
} from '@wallet/contracts/wallet'

import { api } from '@/shared/lib/axios'

export async function fetchWallets(asOf: AsOfQuery['asOf']) {
  const { data } = await api.get<{
    wallets: WalletWithSummaryDto[]
    summary: WalletsSummaryDto
  }>('/wallets', { params: AsOfQuerySchema.encode({ asOf }) })

  return {
    wallets: WalletWithSummarySchema.array().decode(data.wallets),
    summary: WalletsSummarySchema.decode(data.summary),
  }
}

export async function fetchWallet(id: Wallet['id'], asOf: AsOfQuery['asOf']) {
  const { data } = await api.get<WalletWithInvestmentsDto>(`/wallets/${id}`, {
    params: AsOfQuerySchema.encode({ asOf }),
  })

  return WalletWithInvestmentsSchema.decode(data)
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
