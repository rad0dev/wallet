import { Card } from '@/shared/components/ui/card'

export function InvestmentDetailsPanel({
  details,
}: {
  details: { description: string; value: string }[]
}) {
  return (
    <>
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Details</h2>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {details.map((detail) => (
            <div
              key={detail.description}
              className="flex justify-between border-b border-border/50 pb-3"
            >
              <dt className="text-muted-foreground">{detail.description}</dt>
              <dd className="font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </>
  )
}
