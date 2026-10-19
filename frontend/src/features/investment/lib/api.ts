import type {
  CreateInvestmentDto,
  Investment,
  InvestmentDto,
} from '@/features/investment/schemas/investment.schema'
import type { Wallet } from '@/features/wallet/schemas/wallet.schema'

import { InvestmentSchema } from '@/features/investment/schemas/investment.schema'
import { api } from '@/shared/lib/axios'

export async function fetchInvestments(walletId: Wallet['id']) {
  const { data } = await api.get<InvestmentDto[]>(
    `/wallets/${walletId}/investments`
  )

  return InvestmentSchema.array().parse(data)
}

export async function fetchInvestment(id: Investment['id']) {
  const { data } = await api.get<InvestmentDto>(`/investments/${id}`)

  return InvestmentSchema.parse(data)
}

export async function createInvestment(
  walletId: Wallet['id'],
  investment: CreateInvestmentDto
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments`,
    investment
  )

  return InvestmentSchema.parse(data.data)
}

export function deleteInvestment(id: Investment['id']) {
  return api.delete(`/investments/${id}`)
}
