import { Card } from '@/shared/components/ui/card'

export function SummaryCards({
  items,
}: {
  items: { description: string; value: string }[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3 mb-8">
      {items.map((item) => (
        <Card key={item.description} className="p-5">
          <p className="text-sm text-muted-foreground">{item.description}</p>
          <p className="text-xl font-bold mt-1">{item.value}</p>
        </Card>
      ))}
    </div>
  )
}
