import { Card } from '@/shared/components/ui/card'

export function SummaryCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 mb-8">
      <Card className="p-5">
        <p className="text-sm text-muted-foreground">Total Invested</p>
        <p className="text-xl font-bold mt-1">100</p>
      </Card>
      <Card className="p-5">
        <p className="text-sm text-muted-foreground">Total Gain</p>
        <p className="text-xl font-bold mt-1 text-primary">10</p>
      </Card>
      <Card className="p-5">
        <p className="text-sm text-muted-foreground">Avg. Interest Rate</p>
        <p className="text-xl font-bold mt-1">1%</p>
      </Card>
    </div>
  )
}
