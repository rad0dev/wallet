import type { Wallet } from '@wallet/contracts/wallet'

import { getRouteApi, Link } from '@tanstack/react-router'
import {
  MoreHorizontal as MoreHorizontalIcon,
  Plus as PlusIcon,
  Trash2 as TrashIcon,
  Wallet as WalletIcon,
} from 'lucide-react'
import { useState } from 'react'

import { CreateWalletDialog } from '@/features/wallet/components/CreateWalletDialog'
import { DeleteWalletDialog } from '@/features/wallet/components/DeleteWalletDialog'
import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Container } from '@/shared/components/ui/container'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'
import { PageHeader } from '@/shared/components/ui/page-header'
import { formatMoney } from '@/shared/lib/format'

const routeApi = getRouteApi('/_auth/dashboard')

export function DashboardPage() {
  const { wallets, summary } = routeApi.useLoaderData()
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  function handleDeleteWallet(wallet: Wallet) {
    setSelectedWallet(wallet)
    setIsDeleteDialogOpen(true)
  }

  return (
    <>
      <section className="mb-8">
        <Container>
          <PageHeader
            heading="Your Wallets"
            description={
              (wallets?.length
                ? wallets.length === 1
                  ? '1 wallet'
                  : `${wallets.length} wallets`
                : 'No wallets') + ` · ${formatMoney(summary.balance)} total`
            }
            children={
              <Button
                onClick={() => {
                  setIsAddDialogOpen(true)
                }}
                className="gap-2"
              >
                <PlusIcon className="h-4 w-4" />
                New Wallet
              </Button>
            }
          />
        </Container>
      </section>
      <section>
        <Container>
          {!wallets || !wallets.length ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <WalletIcon />
                </EmptyMedia>
                <EmptyTitle>No Wallets Yet</EmptyTitle>
                <EmptyDescription>
                  Get started by creating your first wallet
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  onClick={() => {
                    setIsAddDialogOpen(true)
                  }}
                >
                  Create Wallet
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wallets.map((wallet) => (
                <Card
                  key={wallet.id}
                  className="relative w-full max-w-sm border transition-all hover:border-primary/40"
                >
                  <Link
                    to="/wallet/$walletId"
                    params={{ walletId: wallet.id }}
                    className="absolute inset-[0]"
                  />
                  <CardHeader>
                    <CardTitle>{wallet.name}</CardTitle>
                    <CardAction>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                          >
                            <MoreHorizontalIcon className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                handleDeleteWallet(wallet)
                              }}
                            >
                              <TrashIcon className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">
                      {formatMoney(wallet.summary.balance)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>
      <CreateWalletDialog
        open={isAddDialogOpen}
        openChange={setIsAddDialogOpen}
      />
      <DeleteWalletDialog
        wallet={selectedWallet}
        open={isDeleteDialogOpen}
        openChange={setIsDeleteDialogOpen}
      />
    </>
  )
}
