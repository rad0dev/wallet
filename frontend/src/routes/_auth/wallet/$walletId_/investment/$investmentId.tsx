import { createFileRoute } from '@tanstack/react-router'

import { fetchInvestment } from '@/features/investment/lib/api'
import { InvestmentPage } from '@/pages/InvestmentPage'
import { today } from '@/shared/lib/date'

export const Route = createFileRoute(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)({
  loader: async ({ params: { walletId, investmentId } }) => {
    const investment = await fetchInvestment(investmentId, walletId, today())

    return { investment }
  },
  component: InvestmentPage,
})
