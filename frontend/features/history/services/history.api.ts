import { API_ENDPOINTS, apiClient, isApiConfigured } from '@/lib/api/client'
import type { PaginatedResult } from '@/lib/types/domain.types'
import type { PredictionRecord } from '@/lib/types/prediction.types'
import type { HistoryQuery, HistoryRow } from '@/features/history/types/history.types'
import { getHistoryDetailMock, listHistoryMock } from '@/features/history/services/history.mock'

function buildQueryString(query: HistoryQuery) {
  const params = new URLSearchParams({
    search: query.search,
    level: query.level,
    sortBy: query.sortBy,
    sortDirection: query.sortDirection,
    page: String(query.page),
    pageSize: String(query.pageSize),
  })
  return params.toString()
}

export async function listHistory(query: HistoryQuery): Promise<PaginatedResult<HistoryRow>> {
  if (!isApiConfigured()) return listHistoryMock(query)

  return apiClient.get<PaginatedResult<HistoryRow>>(
    `${API_ENDPOINTS.predictions.list}?${buildQueryString(query)}`,
  )
}

export async function getHistoryDetail(id: string): Promise<PredictionRecord> {
  if (!isApiConfigured()) return getHistoryDetailMock(id)

  return apiClient.get<PredictionRecord>(API_ENDPOINTS.predictions.detail(id))
}
