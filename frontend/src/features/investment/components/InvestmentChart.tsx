import type { ChartConfig } from '@/shared/components/ui/chart'
import type { InvestmentChartData } from '@wallet/contracts/investment'
import type { ReactNode } from 'react'

import { Decimal } from 'decimal.js'
import { CartesianGrid, Line, LineChart, XAxis } from 'recharts'

import { Card } from '@/shared/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/components/ui/chart'
import { formatMoney, formatPercent } from '@/shared/lib/format'

const balanceChartConfig = {
  invested: {
    label: 'Invested',
    color: 'var(--chart-1)',
  },
  balance: {
    label: 'Balance',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const profitChartConfig = {
  profit: {
    label: 'Profit',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig

const returnRateChartConfig = {
  returnRate: {
    label: 'Return',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

function ChartTooltipItem({
  color,
  name,
  value,
}: {
  color?: string
  name: ReactNode
  value: ReactNode
}) {
  return (
    <>
      <div
        className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
        style={{ backgroundColor: color }}
      />
      <div className="flex flex-1 items-center justify-between gap-4 leading-none">
        <span className="text-muted-foreground">{name}</span>
        <span className="font-mono font-medium text-foreground tabular-nums">
          {value}
        </span>
      </div>
    </>
  )
}

export function InvestmentChart({
  data,
  error,
}: {
  data: InvestmentChartData | null
  error: string | null
}) {
  const chartData = data?.map((point) => ({
    date: point.date.getTime(),
    invested: point.invested.toNumber(),
    balance: point.balance.toNumber(),
    profit: point.profit.toNumber(),
    returnRate: point.returnRate.toNumber(),
  }))

  const formatDate = (timestamp: number) =>
    new Date(timestamp).toLocaleDateString('pl-PL', { timeZone: 'UTC' })

  const xAxis = (
    <XAxis
      dataKey="date"
      tickLine={false}
      axisLine={false}
      tickMargin={8}
      minTickGap={32}
      tickFormatter={formatDate}
    />
  )

  return (
    <Card className="p-6">
      <h2 className="mb-4 text-lg font-semibold">Balance history</h2>
      {error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : chartData?.length === 0 ? (
        <p className="text-sm text-muted-foreground">No data yet.</p>
      ) : (
        <div className="grid gap-6">
          <div>
            <h3 className="mb-2 text-sm font-medium text-muted-foreground">
              Invested and balance
            </h3>
            {chartData ? (
              <ChartContainer
                config={balanceChartConfig}
                className="aspect-auto h-[250px] w-full"
              >
                <LineChart accessibilityLayer data={chartData}>
                  <CartesianGrid vertical={false} />
                  {xAxis}
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        labelFormatter={(_, payload) =>
                          formatDate(payload[0]?.payload.date)
                        }
                        formatter={(value, name, item) => (
                          <ChartTooltipItem
                            color={item.color}
                            name={name}
                            value={
                              typeof value === 'number'
                                ? formatMoney(new Decimal(value))
                                : value
                            }
                          />
                        )}
                      />
                    }
                  />
                  <Line
                    dataKey="invested"
                    name={balanceChartConfig.invested.label}
                    type="linear"
                    stroke="var(--color-invested)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    dataKey="balance"
                    name={balanceChartConfig.balance.label}
                    type="linear"
                    stroke="var(--color-balance)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            ) : (
              <div className="h-[250px]" />
            )}
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium text-muted-foreground">
              Profit
            </h3>
            {chartData ? (
              <ChartContainer
                config={profitChartConfig}
                className="aspect-auto h-[250px] w-full"
              >
                <LineChart accessibilityLayer data={chartData}>
                  <CartesianGrid vertical={false} />
                  {xAxis}
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        labelFormatter={(_, payload) =>
                          formatDate(payload[0]?.payload.date)
                        }
                        formatter={(value, name, item) => (
                          <ChartTooltipItem
                            color={item.color}
                            name={name}
                            value={
                              typeof value === 'number'
                                ? formatMoney(new Decimal(value))
                                : value
                            }
                          />
                        )}
                      />
                    }
                  />
                  <Line
                    dataKey="profit"
                    name={profitChartConfig.profit.label}
                    type="linear"
                    stroke="var(--color-profit)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            ) : (
              <div className="h-[250px]" />
            )}
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium text-muted-foreground">
              Return (time-weighted)
            </h3>
            {chartData ? (
              <ChartContainer
                config={returnRateChartConfig}
                className="aspect-auto h-[250px] w-full"
              >
                <LineChart accessibilityLayer data={chartData}>
                  <CartesianGrid vertical={false} />
                  {xAxis}
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        labelFormatter={(_, payload) =>
                          formatDate(payload[0]?.payload.date)
                        }
                        formatter={(value, name, item) => (
                          <ChartTooltipItem
                            color={item.color}
                            name={name}
                            value={
                              typeof value === 'number'
                                ? formatPercent(new Decimal(value))
                                : value
                            }
                          />
                        )}
                      />
                    }
                  />
                  <Line
                    dataKey="returnRate"
                    name={returnRateChartConfig.returnRate.label}
                    type="linear"
                    stroke="var(--color-returnRate)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            ) : (
              <div className="h-[250px]" />
            )}
          </div>
        </div>
      )}
    </Card>
  )
}
