import type { WalletModel } from '@/features/wallet/types/wallet.types'
import type { SubmitEvent } from 'react'

import { getRouteApi, Link, useRouter } from '@tanstack/react-router'
import {
  MoreHorizontal as MoreHorizontalIcon,
  Plus as PlusIcon,
  Trash2 as TrashIcon,
  Wallet as WalletIcon,
} from 'lucide-react'
import { useState } from 'react'

import { createWallet, deleteWallet } from '@/features/wallet/lib/api'
import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Container } from '@/shared/components/ui/container'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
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
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { PageHeader } from '@/shared/components/ui/page-header'

const routeApi = getRouteApi('/_auth/dashboard')

export function DashboardPage() {
  const wallets: WalletModel[] | null = routeApi.useLoaderData()
  const router = useRouter()
  const [selectedWallet, setSelectedWallet] = useState<WalletModel | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  async function handleNewWalletSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value

    if (!name || !name.trim()) {
      console.log('Wallet name not provided')
      return
    }

    try {
      await createWallet(name)
      setIsAddDialogOpen(false)
      router.invalidate()
    } catch (err) {
      console.log(err)
    }
  }

  function handleDeleteWallet(wallet: WalletModel) {
    setSelectedWallet(wallet)
    setIsDeleteDialogOpen(true)
  }

  async function handleDeleteWalletSubmit() {
    if (!selectedWallet) {
      console.log('An error occured')
      return
    }

    try {
      await deleteWallet(selectedWallet.id)
      setIsDeleteDialogOpen(false)
      router.invalidate()
    } catch (err) {
      console.log(err)
    }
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
                : 'No wallets') + ' · X PLN total'
            }
            button={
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
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleNewWalletSubmit} className="contents">
            <DialogHeader>
              <DialogTitle>Create Wallet</DialogTitle>
              <DialogDescription>
                Give your wallet a name to help you organize your savings.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="name">Wallet Name</Label>
                <Input id="name" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Create</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Wallet</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete wallet?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleDeleteWalletSubmit}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
