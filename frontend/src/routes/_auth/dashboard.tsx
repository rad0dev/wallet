import { createFileRoute } from '@tanstack/react-router'

import { Dashboard } from '@/features/Dashboard/components/Dashboard'
import { fetchWallets } from '@/features/Dashboard/lib/utils'

export const Route = createFileRoute('/_auth/dashboard')({
  loader: () => fetchWallets(),
  component: Dashboard,
})
