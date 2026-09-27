import { createFileRoute } from '@tanstack/react-router'

import { fetchInvestments } from '@/features/investment/lib/api'
import { fetchWallet } from '@/features/wallet/lib/api'
import { WalletPage } from '@/features/wallet/pages/WalletPage'

export const Route = createFileRoute('/_auth/wallet/$walletId')({
  loader: async ({ params: { walletId } }) => {
    const [wallet, investments] = await Promise.all([
      fetchWallet(walletId),
      fetchInvestments(walletId),
    ])

    return { wallet, investments }
  },
  component: WalletPage,
})
