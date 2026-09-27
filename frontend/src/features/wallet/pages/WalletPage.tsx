import type { InvestmentModel } from '@/features/investment/types/investment.types'
import type { WalletModel } from '@/features/wallet/types/wallet.types'

import { getRouteApi, Link } from '@tanstack/react-router'
import {
  ArrowLeft as ArrowLeftIcon,
  Plus as PlusIcon,
  Wallet as WalletIcon,
} from 'lucide-react'
import { useState } from 'react'

import { InvestmentsList } from '@/features/investment/components/InvestmentsList'
import { createInvestment } from '@/features/investment/lib/api'
import { Button } from '@/shared/components/ui/button'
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
import { PageNav } from '@/shared/components/ui/page-nav'

const routeApi = getRouteApi('/_auth/wallet/$walletId')

export function WalletPage() {
  const {
    wallet,
    investments,
  }: { wallet: WalletModel; investments: InvestmentModel[] } =
    routeApi.useLoaderData()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  async function handleNewInvestmentSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value

    if (!name || !name.trim()) {
      console.log('Investment name not provided')
      return
    }

    try {
      await createInvestment({ name, walletId: wallet.id })
      setIsAddDialogOpen(false)
      // router.invalidate()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <>
      <section className="mb-6">
        <Container>
          <PageNav>
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to dashboard
            </Link>
          </PageNav>
        </Container>
      </section>
      <section className="mb-8">
        <Container>
          <PageHeader
            heading={wallet.name}
            description="3 investments · X PLN total"
            button={
              <Button
                className="gap-2"
                size="lg"
                onClick={() => {
                  setIsAddDialogOpen(true)
                }}
              >
                <PlusIcon className="h-4 w-4" />
                New Investment
              </Button>
            }
          />
        </Container>
      </section>
      <section>
        <Container>
          {!investments || !investments.length ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <WalletIcon />
                </EmptyMedia>
                <EmptyTitle>No Investments Yet</EmptyTitle>
                <EmptyDescription>
                  Get started by creating your first investment
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  onClick={() => {
                    setIsAddDialogOpen(true)
                  }}
                >
                  Create Investment
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <InvestmentsList investments={investments} />
          )}
        </Container>
      </section>
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleNewInvestmentSubmit} className="contents">
            <DialogHeader>
              <DialogTitle>Create Investment</DialogTitle>
              <DialogDescription>
                Give your investment a name.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="name">Investment Name</Label>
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
    </>
  )
}
