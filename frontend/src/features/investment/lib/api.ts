import { api } from '@/shared/lib/axios'

export async function fetchInvestments(walletId) {
  const res = await api.get(`/wallets/${walletId}/investments`)

  return res?.data || null
}

export async function fetchInvestment(id: string) {
  const res = await api.get(`/investments/${id}`)

  return res?.data || null
}

export async function createInvestment({ name, walletId }) {
  const res = await api.post('/investments', {
    name,
    walletId,
    type: 'DEPOSIT',
  })

  return res
}

export async function deleteInvestment(id: string) {
  const res = await api.delete(`/investments/${id}`)

  return res
}
