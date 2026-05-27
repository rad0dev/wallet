import { createFileRoute } from '@tanstack/react-router'
import { CreateWalletForm } from '@/features/CreateWallet/components/CreateWalletForm'

export const Route = createFileRoute('/_auth/create-wallet')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CreateWalletForm />
}
