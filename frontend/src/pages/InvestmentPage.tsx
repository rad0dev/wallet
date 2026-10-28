import type { InvestmentTransactionFormValues } from '@/features/investment/forms/create-investment-transaction.form'

import { getRouteApi, Link } from '@tanstack/react-router'
import {
  ArrowDownToLine as ArrowDownToLineIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowUpFromLineIcon,
} from 'lucide-react'
import { useState } from 'react'

import { CreateInvestmentTransactionDialog } from '@/features/investment/components/CreateInvestmentTransactionDialog'
import { INVESTMENT_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { Container } from '@/shared/components/ui/container'
import { PageHeader } from '@/shared/components/ui/page-header'
import { PageNav } from '@/shared/components/ui/page-nav'

const routeApi = getRouteApi(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)

export function InvestmentPage() {
  const { wallet, investment } = routeApi.useLoaderData()
  const [
    isCreateInvestmentTransactionDialogOpen,
    setIsCreateInvestmentTransactionDialogOpen,
  ] = useState(false)
  const [transactionType, setTransactionType] =
    useState<InvestmentTransactionFormValues['type']>('CONTRIBUTION')

  function handleCreateInvestmentTransaction(
    type: InvestmentTransactionFormValues['type']
  ) {
    setTransactionType(type)
    setIsCreateInvestmentTransactionDialogOpen(true)
  }

  return (
    <>
      <section className="mb-6">
        <Container>
          <PageNav>
            <Link
              to={`/wallet/$walletId`}
              params={{ walletId: wallet.id }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to {wallet.name}
            </Link>
          </PageNav>
        </Container>
      </section>
      <section className="mb-8">
        <Container>
          <PageHeader
            heading={investment.name}
            description={INVESTMENT_TYPE_LABELS[investment.type]}
          />
        </Container>
      </section>
      <section className="mb-6">
        <Container>
          <Card className="mb-6 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Available balance
                </p>
                <p className="text-2xl font-bold">$100</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Add money or record a withdrawal from this account.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  className="gap-2"
                  onClick={() => {
                    handleCreateInvestmentTransaction('CONTRIBUTION')
                  }}
                >
                  <ArrowDownToLineIcon className="h-4 w-4" />
                  Deposit money
                </Button>
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => {
                    handleCreateInvestmentTransaction('WITHDRAWAL')
                  }}
                >
                  <ArrowUpFromLineIcon className="h-4 w-4" />
                  Withdraw money
                </Button>
              </div>
            </div>
          </Card>
        </Container>
      </section>
      <section>
        <Container>
          {/*!investments || !investments.length ? (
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
              <SummaryCards />
              <InvestmentsList investments={investments} />
            </>
          )*/}
        </Container>
      </section>
      <CreateInvestmentTransactionDialog
        open={isCreateInvestmentTransactionDialogOpen}
        openChange={setIsCreateInvestmentTransactionDialogOpen}
        type={transactionType}
        investmentId={investment.id}
        walletId={wallet.id}
      />
    </>
  )
}
