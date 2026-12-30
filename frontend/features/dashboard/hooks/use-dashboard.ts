'use client'

import useSWR from 'swr'
import { fetchDashboardSummary } from '@/features/dashboard/services/dashboard.api'

export function useDashboard() {
  const { data, error, isLoading, mutate } = useSWR('dashboard', fetchDashboardSummary)

  return {
    summary: data,
    isLoading,
    error: error as Error | undefined,
    retry: () => void mutate(),
  }
}
