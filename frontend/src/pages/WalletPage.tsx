import { getRouteApi, Link } from '@tanstack/react-router'
import {
  ArrowLeft as ArrowLeftIcon,
  Plus as PlusIcon,
  Wallet as WalletIcon,
} from 'lucide-react'
import { useState } from 'react'

import { CreateInvestmentDialog } from '@/features/investment/components/CreateInvestmentDialog'
import { InvestmentsList } from '@/features/investment/components/InvestmentsList'
import { SummaryCards } from '@/features/wallet/components/SummaryCards'
import { Button } from '@/shared/components/ui/button'
import { Container } from '@/shared/components/ui/container'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'
import { PageHeader } from '@/shared/components/ui/page-header'
import { PageNav } from '@/shared/components/ui/page-nav'
import { formatMoney } from '@/shared/lib/format'

const routeApi = getRouteApi('/_auth/wallet/$walletId')

export function WalletPage() {
  const { wallet, investments } = routeApi.useLoaderData()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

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
            description={
              (investments.length
                ? investments.length === 1
                  ? '1 investment'
                  : `${investments.length} investments`
                : 'No investments') +
              ` · ${formatMoney(wallet.summary.balance)} total`
            }
            children={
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
            <>
              <SummaryCards
                items={[
                  {
                    description: 'Total Invested',
                    value: formatMoney(wallet.summary.invested),
                  },
                  {
                    description: 'Total Interest',
                    value: formatMoney(wallet.summary.interest),
                  },
                  {
                    description: 'Avg. Interest Rate',
                    value:
                      wallet.summary.interestRate
                        .toDecimalPlaces(2)
                        .toString() + '%',
                  },
                ]}
              />
              <InvestmentsList investments={investments} />
            </>
          )}
        </Container>
      </section>
      <CreateInvestmentDialog
        open={isAddDialogOpen}
        openChange={setIsAddDialogOpen}
        walletId={wallet.id}
      />
    </>
  )
}
