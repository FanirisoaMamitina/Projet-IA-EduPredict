import { API_ENDPOINTS, apiClient, isApiConfigured } from '@/lib/api/client'
import type { AnalyticsOverview, AnalyticsPeriod } from '@/features/analytics/types/analytics.types'
import { fetchAnalyticsMock } from '@/features/analytics/services/analytics.mock'

export async function fetchAnalyticsOverview(period: AnalyticsPeriod): Promise<AnalyticsOverview> {
  if (!isApiConfigured()) return fetchAnalyticsMock(period)

  return apiClient.get<AnalyticsOverview>(
    `${API_ENDPOINTS.analytics.overview}?period=${encodeURIComponent(period)}`,
  )
}
