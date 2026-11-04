import { createFileRoute } from '@tanstack/react-router'

import { fetchInvestment } from '@/features/investment/lib/api'
import { fetchWallet } from '@/features/wallet/lib/api'
import { InvestmentPage } from '@/pages/InvestmentPage'
import { today } from '@/shared/lib/date'

export const Route = createFileRoute(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)({
  loader: async ({ params: { walletId, investmentId } }) => {
    const asOf = today()
    const [wallet, investment] = await Promise.all([
      fetchWallet(walletId, asOf),
      fetchInvestment(investmentId, walletId, asOf),
    ])

    return { wallet, investment }
  },
  component: InvestmentPage,
})
