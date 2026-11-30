import type {
  CreateInvestment,
  CreateInvestmentTransaction,
  Investment,
  InvestmentChartDataDto,
  InvestmentDto,
  UpdateInvestment,
} from '@wallet/contracts/investment'
import type { AsOfQuery } from '@wallet/contracts/query'
import type { Wallet } from '@wallet/contracts/wallet'

import {
  CreateInvestmentSchema,
  CreateInvestmentTransactionSchema,
  InvestmentChartDataSchema,
  InvestmentSchema,
  UpdateInvestmentSchema,
} from '@wallet/contracts/investment'
import { AsOfQuerySchema } from '@wallet/contracts/query'

import { api } from '@/shared/lib/axios'

export async function fetchInvestment(
  id: Investment['id'],
  walletId: Wallet['id'],
  asOf: AsOfQuery['asOf']
) {
  const { data } = await api.get<InvestmentDto>(
    `/wallets/${walletId}/investments/${id}`,
    { params: AsOfQuerySchema.encode({ asOf }) }
  )

  return InvestmentSchema.decode(data)
}

export async function createInvestment(
  investment: CreateInvestment,
  walletId: Wallet['id'],
  asOf: AsOfQuery['asOf']
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments`,
    CreateInvestmentSchema.encode(investment),
    { params: AsOfQuerySchema.encode({ asOf }) }
  )

  return InvestmentSchema.decode(data.data)
}

export async function updateInvestment(
  investment: UpdateInvestment,
  id: Investment['id'],
  walletId: Wallet['id'],
  asOf: AsOfQuery['asOf']
) {
  const { data } = await api.put<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments/${id}`,
    UpdateInvestmentSchema.encode(investment),
    { params: AsOfQuerySchema.encode({ asOf }) }
  )

  return InvestmentSchema.decode(data.data)
}

export function deleteInvestment(id: Investment['id'], walletId: Wallet['id']) {
  return api.delete(`/wallets/${walletId}/investments/${id}`)
}

export async function createInvestmentTransaction(
  transaction: CreateInvestmentTransaction,
  investmentId: Investment['id'],
  walletId: Wallet['id'],
  asOf: AsOfQuery['asOf']
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments/${investmentId}/transactions`,
    CreateInvestmentTransactionSchema.encode(transaction),
    { params: AsOfQuerySchema.encode({ asOf }) }
  )

  return InvestmentSchema.decode(data.data)
}

export async function fetchInvestmentChartData(
  id: Investment['id'],
  walletId: Wallet['id'],
  asOf: AsOfQuery['asOf']
) {
  const { data } = await api.get<InvestmentChartDataDto>(
    `/wallets/${walletId}/investments/${id}/chart`,
    { params: AsOfQuerySchema.encode({ asOf }) }
  )

  return InvestmentChartDataSchema.decode(data)
}
