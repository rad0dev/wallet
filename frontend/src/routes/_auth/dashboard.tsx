import { createFileRoute } from '@tanstack/react-router'

import { fetchWallets } from '@/features/wallet/lib/api'
import { DashboardPage } from '@/pages/DashboardPage'

export const Route = createFileRoute('/_auth/dashboard')({
  loader: () => fetchWallets(),
  component: DashboardPage,
})
