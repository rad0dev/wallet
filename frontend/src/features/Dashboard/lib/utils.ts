import { api } from '@/shared/lib/axios'

export async function fetchWallets() {
  const res = await api.get('/wallets')
  console.log(res)

  return res?.data || null
}

export async function createWallet(name: string) {
  const res = await api.post('/wallets', { name })

  return res
}
