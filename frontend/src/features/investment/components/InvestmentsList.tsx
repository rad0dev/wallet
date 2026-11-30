import type { Investment } from '@wallet/contracts/investment'

import { Link } from '@tanstack/react-router'
import { ChevronRight as ChevronRightIcon } from 'lucide-react'

import { INVESTMENT_TYPE_LABELS } from '@/features/investment/constants/investment.constants'
import { Card } from '@/shared/components/ui/card'
import { formatMoney } from '@/shared/lib/format'

export function InvestmentsList({
  investments,
}: {
  investments: Investment[]
}) {
  return (
    <Card className="gap-0 divide-y divide-border/50">
      {investments.map((investment) => (
        <Link
          key={investment.id}
          to="/wallet/$walletId/investment/$investmentId"
          params={{
            walletId: investment.wallet.id,
            investmentId: investment.id,
          }}
        >
          <div className="flex justify-between gap-4 p-4">
            <div>
              <p className="font-medium truncate">{investment.name}</p>
              <p className="text-sm text-muted-foreground">
                {INVESTMENT_TYPE_LABELS[investment.type]}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="font-medium">
                  {formatMoney(investment.summary.balance)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {formatMoney(investment.summary.profit)}
                </p>
              </div>
              <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </Link>
      ))}
    </Card>
  )
}
