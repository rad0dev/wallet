import { createFileRoute } from '@tanstack/react-router'

import { fetchInvestment } from '@/features/investment/lib/api'
import { fetchWallet } from '@/features/wallet/lib/api'
import { InvestmentPage } from '@/pages/InvestmentPage'

export const Route = createFileRoute(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)({
  loader: async ({ params: { walletId, investmentId } }) => {
    const [wallet, investment] = await Promise.all([
      fetchWallet(walletId),
      fetchInvestment(investmentId, walletId),
    ])

    return { wallet, investment }
  },
  component: InvestmentPage,
})
