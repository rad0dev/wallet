import { api } from '@/shared/lib/axios'

export async function fetchWallets() {
  const res = await api.get('/wallets')

  return res?.data || null
}

export async function fetchWallet(id: string) {
  const res = await api.get(`/wallets/${id}`)

  return res?.data || null
}

export async function createWallet(name: string) {
  const res = await api.post('/wallets', { name })

  return res
}

export async function deleteWallet(id: string) {
  const res = await api.delete(`/wallets/${id}`)

  return res
}
