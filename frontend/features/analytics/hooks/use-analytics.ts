'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { fetchAnalyticsOverview } from '@/features/analytics/services/analytics.api'
import type { AnalyticsPeriod } from '@/features/analytics/types/analytics.types'

export function useAnalytics() {
  const [period, setPeriod] = useState<AnalyticsPeriod>('weekly')
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ['analytics', period],
    ([, currentPeriod]) => fetchAnalyticsOverview(currentPeriod as AnalyticsPeriod),
  )

  return {
    period,
    setPeriod,
    overview: data,
    isLoading,
    isValidating,
    error: error as Error | undefined,
    retry: () => void mutate(),
  }
}
