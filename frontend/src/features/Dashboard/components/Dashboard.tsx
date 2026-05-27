// import { Link } from '@tanstack/react-router'
import type { SubmitEvent } from 'react'
import type { WalletModel } from '../types/wallet.types'
import { api } from '@/shared/lib/axios'
import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { Route } from '@/routes/_auth/dashboard'
import { Wallet as WalletIcon } from 'lucide-react'

export function Dashboard() {
  const wallets: WalletModel[] | null = Route.useLoaderData()

  async function handleNewWalletSubmit(e: SubmitEvent<HTMLFormElement>) {
    console.log('handleNewWalletSubmit')
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value

    try {
      const { data } = await api.post('wallets', { name })
    } catch {
      // setError('Invalid email or password.')
    } finally {
      // setIsLoading(false)
    }
  }

  if (!wallets || !wallets.length) {
    return (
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
          <Dialog>
            <DialogTrigger asChild>
              <Button>Create Wallet</Button>
            </DialogTrigger>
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
        </EmptyContent>
      </Empty>
    )
  }

  return (
    <section className="relative min-h-screen pt-24 pb-16">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wallets.map((wallet) => (
            <Card key={wallet.id} className="w-full max-w-sm">
              <CardHeader>
                <CardTitle>{wallet.name}</CardTitle>
                <CardAction></CardAction>
              </CardHeader>
              <CardContent>
                <pre>{JSON.stringify(wallet)}</pre>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
