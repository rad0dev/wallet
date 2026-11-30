import { getRouteApi, Link } from '@tanstack/react-router'
import {
  GOVERNMENT_BOND_INTEREST_PERIOD_COUNT,
  GOVERNMENT_BOND_INTEREST_PERIOD_MONTHS,
} from '@wallet/contracts/investment'
import {
  ArrowLeft as ArrowLeftIcon,
  Pencil as PencilIcon,
  Trash2 as TrashIcon,
} from 'lucide-react'
import { useState } from 'react'

import { DeleteInvestmentDialog } from '@/features/investment/components/DeleteInvestmentDialog'
import { EditInvestmentDialog } from '@/features/investment/components/EditInvestmentDialog'
import { InvestmentChart } from '@/features/investment/components/InvestmentChart'
import { InvestmentDetailsPanel } from '@/features/investment/components/InvestmentDetailsPanel'
import { InvestmentTransactionsPanel } from '@/features/investment/components/InvestmentTransactionsPanel'
import {
  DEPOSIT_PERIOD_TYPE_LABELS,
  GOVERNMENT_BOND_KIND_LABELS,
  INVESTMENT_TYPE_LABELS,
  SAVINGS_ACCOUNT_CAPITALIZATION_LABELS,
} from '@/features/investment/constants/investment.constants'
import { useInvestmentChartData } from '@/features/investment/hooks/useInvestmentChartData'
import { Button } from '@/shared/components/ui/button'
import { Container } from '@/shared/components/ui/container'
import { PageHeader } from '@/shared/components/ui/page-header'
import { PageNav } from '@/shared/components/ui/page-nav'
import { formatMoney, formatPercent } from '@/shared/lib/format'

const routeApi = getRouteApi(
  '/_auth/wallet/$walletId_/investment/$investmentId'
)

export function InvestmentPage() {
  const { investment } = routeApi.useLoaderData()
  const chartData = useInvestmentChartData(investment)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const returnRate = chartData.data?.at(-1)?.returnRate
  const prepareTypeDetails = () => {
    switch (investment.type) {
      case 'DEPOSIT':
        return [
          {
            description: 'Interest Rate',
            value: formatPercent(investment.details.annualInterestRate),
          },
          {
            description: 'Period',
            value: `${investment.details.period} ${DEPOSIT_PERIOD_TYPE_LABELS[investment.details.periodType]}`,
          },
        ]
      case 'SAVINGS_ACCOUNT':
        return [
          {
            description: 'Capitalization',
            value:
              SAVINGS_ACCOUNT_CAPITALIZATION_LABELS[
                investment.details.capitalization
              ],
          },
        ]
      case 'GOVERNMENT_BOND': {
        const { kind, quantity, startDate } = investment.details
        const maturityMonths =
          GOVERNMENT_BOND_INTEREST_PERIOD_MONTHS[kind] *
          GOVERNMENT_BOND_INTEREST_PERIOD_COUNT[kind]
        const maturityTime = new Date(
          Date.UTC(
            startDate.getUTCFullYear(),
            startDate.getUTCMonth() + maturityMonths
          )
        )
        const maturityMonth = String(maturityTime.getUTCMonth() + 1).padStart(
          2,
          '0'
        )
        const maturityYear = String(
          maturityTime.getUTCFullYear() % 100
        ).padStart(2, '0')

        return [
          {
            description: 'Kind',
            value: GOVERNMENT_BOND_KIND_LABELS[kind],
          },
          {
            description: 'Series',
            value: `${kind}${maturityMonth}${maturityYear}`,
          },
          {
            description: 'Quantity',
            value: String(quantity),
          },
        ]
      }
    }
  }

  return (
    <>
      <section className="mb-6">
        <Container>
          <PageNav>
            <Link
              to={`/wallet/$walletId`}
              params={{ walletId: investment.wallet.id }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to {investment.wallet.name}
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
      <section className="mb-6">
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
                description: 'Balance',
                value: formatMoney(investment.summary.balance),
              },
              {
                description: 'Profit',
                value: formatMoney(investment.summary.profit),
              },
              {
                description: 'Return (time-weighted)',
                value: returnRate ? formatPercent(returnRate) : '—',
              },
              ...prepareTypeDetails(),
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

      <section>
        <Container>
          <InvestmentChart data={chartData.data} error={chartData.error} />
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
