import { createFileRoute } from '@tanstack/react-router'
import { fetchWallets } from '@/features/Dashboard/lib/utils'
import { Dashboard } from '@/features/Dashboard/components/Dashboard'

export const Route = createFileRoute('/_auth/dashboard')({
  loader: () => fetchWallets(),
  component: Dashboard,
})
