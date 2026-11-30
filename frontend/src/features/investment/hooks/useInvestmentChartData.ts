import type {
  Investment,
  InvestmentChartData,
} from '@wallet/contracts/investment'

import { useEffect, useState } from 'react'

import { fetchInvestmentChartData } from '@/features/investment/lib/api'
import { getApiErrorMessage } from '@/shared/lib/axios'
import { today } from '@/shared/lib/date'

export function useInvestmentChartData(investment: Investment) {
  const [result, setResult] = useState<{
    data: InvestmentChartData | null
    error: string | null
  }>({ data: null, error: null })

  useEffect(() => {
    let ignore = false

    fetchInvestmentChartData(investment.id, investment.wallet.id, today())
      .then((data) => {
        if (!ignore) {
          setResult({ data, error: null })
        }
      })
      .catch((err: unknown) => {
        if (!ignore) {
          setResult({ data: null, error: getApiErrorMessage(err) })
        }
      })

    return () => {
      ignore = true
    }
  }, [investment])

  return result
}
