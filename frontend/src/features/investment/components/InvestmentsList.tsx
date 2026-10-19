import type { Investment } from '@/features/investment/schemas/investment.schema'

import { ChevronRight as ChevronRightIcon } from 'lucide-react'

import { Card } from '@/shared/components/ui/card'
import { formatMoney } from '@/shared/lib/format'

import { INVESTMENT_TYPE_LABELS } from './constants/investment.constants'

export function InvestmentsList({
  investments,
}: {
  investments: Investment[]
}) {
  return (
    <Card className="gap-0 divide-y divide-border/50">
      {investments.map((investment) => (
        <div key={investment.id} className="flex justify-between gap-4 p-4">
          <div>
            <p className="font-medium truncate">{investment.name}</p>
            <p className="text-sm text-muted-foreground">
              {INVESTMENT_TYPE_LABELS[investment.type]}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="font-medium">
                {formatMoney(investment.details.amount)}
              </p>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      ))}
    </Card>
  )
}
