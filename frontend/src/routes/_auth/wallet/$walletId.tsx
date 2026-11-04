import { createFileRoute } from '@tanstack/react-router'

import { fetchInvestments } from '@/features/investment/lib/api'
import { fetchWallet } from '@/features/wallet/lib/api'
import { WalletPage } from '@/pages/WalletPage'
import { today } from '@/shared/lib/date'

export const Route = createFileRoute('/_auth/wallet/$walletId')({
  loader: async ({ params: { walletId } }) => {
    const asOf = today()
    const [wallet, investments] = await Promise.all([
      fetchWallet(walletId, asOf),
      fetchInvestments(walletId, asOf),
    ])

    return { wallet, investments }
  },
  component: WalletPage,
})
