import { createFileRoute } from '@tanstack/react-router'

import { fetchWallet } from '@/features/wallet/lib/api'
import { WalletPage } from '@/pages/WalletPage'
import { today } from '@/shared/lib/date'

export const Route = createFileRoute('/_auth/wallet/$walletId')({
  loader: async ({ params: { walletId } }) => {
    const wallet = await fetchWallet(walletId, today())

    return { wallet }
  },
  component: WalletPage,
})
