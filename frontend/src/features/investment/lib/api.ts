import type {
  CreateInvestment,
  CreateInvestmentTransaction,
  CreateInvestmentTransactionDto,
  Investment,
  InvestmentDto,
} from '@wallet/contracts/investment'
import type { Wallet } from '@wallet/contracts/wallet'

import {
  CreateInvestmentSchema,
  CreateInvestmentTransactionSchema,
  InvestmentSchema,
  InvestmentTransactionSchema,
} from '@wallet/contracts/investment'

import { api } from '@/shared/lib/axios'

export async function fetchInvestments(walletId: Wallet['id']) {
  const { data } = await api.get<InvestmentDto[]>(
    `/wallets/${walletId}/investments`
  )

  return InvestmentSchema.array().decode(data)
}

export async function fetchInvestment(
  id: Investment['id'],
  walletId: Wallet['id']
) {
  const { data } = await api.get<InvestmentDto>(
    `/wallets/${walletId}/investments/${id}`
  )

  return InvestmentSchema.decode(data)
}

export async function createInvestment(
  investment: CreateInvestment,
  walletId: Wallet['id']
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments`,
    CreateInvestmentSchema.encode(investment)
  )

  return InvestmentSchema.decode(data.data)
}

export function deleteInvestment(id: Investment['id'], walletId: Wallet['id']) {
  return api.delete(`/wallets/${walletId}/investments/${id}`)
}

export async function createInvestmentTransaction(
  transaction: CreateInvestmentTransaction,
  investmentId: Investment['id'],
  walletId: Wallet['id']
) {
  const { data } = await api.post<{ data: InvestmentDto }>(
    `/wallets/${walletId}/investments/${investmentId}/transactions`,
    CreateInvestmentTransactionSchema.encode(transaction)
  )

  return InvestmentSchema.decode(data.data)
}
