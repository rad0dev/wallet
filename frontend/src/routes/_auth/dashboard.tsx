import { createFileRoute } from '@tanstack/react-router'

import { fetchWallets } from '@/features/wallet/lib/api'
import { DashboardPage } from '@/pages/DashboardPage'
import { today } from '@/shared/lib/date'

export const Route = createFileRoute('/_auth/dashboard')({
  loader: () => fetchWallets(today()),
  component: DashboardPage,
})
