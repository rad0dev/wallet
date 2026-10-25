import type {
  CreateInvestment,
  Investment,
  InvestmentDto,
} from '@wallet/contracts/investment'
import type { Wallet } from '@wallet/contracts/wallet'

import {
  CreateInvestmentSchema,
  InvestmentSchema,
} from '@wallet/contracts/investment'

import { api } from '@/shared/lib/axios'

export async function fetchInvestments(walletId: Wallet['id']) {
  const { data } = await api.get<InvestmentDto[]>(
    `/wallets/${walletId}/investments`
  )

  return InvestmentSchema.array().decode(data)
}

export async function fetchInvestment(id: Investment['id']) {
  const { data } = await api.get<InvestmentDto>(`/investments/${id}`)

  return InvestmentSchema.decode(data)
}

export async function createInvestment(
  walletId: Wallet['id'],
  investment: CreateInvestment
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments`,
    CreateInvestmentSchema.encode(investment)
  )

  return InvestmentSchema.decode(data.data)
}

export function deleteInvestment(id: Investment['id']) {
  return api.delete(`/investments/${id}`)
}
