import type { InvestmentTransactionFormValues } from '@/features/investment/forms/create-investment-transaction.form'
import type { Investment } from '@wallet/contracts/investment'

import {
  ArrowDownToLine as ArrowDownToLineIcon,
  ArrowUpFromLineIcon,
} from 'lucide-react'
import { useState } from 'react'

import { CreateInvestmentTransactionDialog } from '@/features/investment/components/CreateInvestmentTransactionDialog'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { formatMoney } from '@/shared/lib/format'

export function InvestmentTransactionsPanel({
  investment,
}: {
  investment: Investment
}) {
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
      <Card className="mb-6 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Available balance</p>
            <p className="text-2xl font-bold">
              {formatMoney(investment.summary.balance)}
            </p>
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
      <CreateInvestmentTransactionDialog
        open={isCreateInvestmentTransactionDialogOpen}
        openChange={setIsCreateInvestmentTransactionDialogOpen}
        type={transactionType}
        investmentId={investment.id}
        walletId={investment.wallet.id}
      />
    </>
  )
}
