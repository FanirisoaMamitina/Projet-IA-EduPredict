'use client'

import useSWR from 'swr'
import { getHistoryDetail } from '@/features/history/services/history.api'

export function usePredictionDetail(id: string | null) {
  const { data, error, isLoading } = useSWR(
    id ? ['history', 'detail', id] : null,
    ([, , recordId]) => getHistoryDetail(recordId as string),
  )

  return {
    record: data,
    isLoading,
    error: error as Error | undefined,
  }
}
