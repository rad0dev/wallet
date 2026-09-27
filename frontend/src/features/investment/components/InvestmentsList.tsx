import { Link } from '@tanstack/react-router'
import { ChevronRight as ChevronRightIcon } from 'lucide-react'

import { Card } from '@/shared/components/ui/card'

export function InvestmentsList({ investments }) {
  return (
    <Card className="gap-0 divide-y divide-border/50">
      {investments.map((investment) => (
        <Link className="flex justify-between gap-4 p-4">
          <div>
            <p className="font-medium truncate">{investment.name}</p>
            <p className="text-sm text-muted-foreground">Type</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="font-medium">100 PLN</p>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
          </div>
        </Link>
      ))}
    </Card>
  )
}
