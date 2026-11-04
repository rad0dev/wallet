import { getRouteApi, Link } from '@tanstack/react-router'
import {
  ArrowLeft as ArrowLeftIcon,
  Pencil as PencilIcon,
  Trash2 as TrashIcon,
} from 'lucide-react'
import { useState } from 'react'

import { DeleteInvestmentDialog } from '@/features/investment/components/DeleteInvestmentDialog'
import { EditInvestmentDialog } from '@/features/investment/components/EditInvestmentDialog'
import { InvestmentDetailsPanel } from '@/features/investment/components/InvestmentDetailsPanel'
import { InvestmentTransactionsPanel } from '@/features/investment/components/InvestmentTransactionsPanel'
import { INVESTMENT_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import { Button } from '@/shared/components/ui/button'
import { Container } from '@/shared/components/ui/container'
import { PageHeader } from '@/shared/components/ui/page-header'
import { PageNav } from '@/shared/components/ui/page-nav'
import { formatMoney } from '@/shared/lib/format'

const routeApi = getRouteApi(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)

export function InvestmentPage() {
  const { wallet, investment } = routeApi.useLoaderData()
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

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
            children={
              <div className="flex gap-2">
                <Button
                  className="gap-2"
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setIsEditDialogOpen(true)
                  }}
                >
                  <PencilIcon className="h-4 w-4" />
                  Edit
                </Button>
                <Button
                  className="text-destructive gap-2"
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setIsDeleteDialogOpen(true)
                  }}
                >
                  <TrashIcon className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            }
          />
        </Container>
      </section>
      {investment.type === 'SAVINGS_ACCOUNT' && (
        <section className="mb-6">
          <Container>
            <InvestmentTransactionsPanel investment={investment} />
          </Container>
        </section>
      )}
      <section>
        <Container>
          <InvestmentDetailsPanel
            details={[
              {
                description: 'Type',
                value: INVESTMENT_TYPE_LABELS[investment.type],
              },
              {
                description: 'Invested',
                value: formatMoney(investment.summary.invested),
              },
              {
                description: 'Interest',
                value: formatMoney(investment.summary.interest),
              },
              {
                description: 'Balance',
                value: formatMoney(investment.summary.balance),
              },
              {
                description: 'Interest Rate',
                value: `${investment.summary.interestRate}%`,
              },
              {
                description: 'Start Date',
                value: investment.details.startDate.toLocaleDateString(
                  'pl-PL',
                  { timeZone: 'UTC' }
                ),
              },
            ]}
          />
        </Container>
      </section>
      <EditInvestmentDialog
        investment={investment}
        open={isEditDialogOpen}
        openChange={setIsEditDialogOpen}
      />
      <DeleteInvestmentDialog
        investment={investment}
        open={isDeleteDialogOpen}
        openChange={setIsDeleteDialogOpen}
      />
    </>
  )
}
