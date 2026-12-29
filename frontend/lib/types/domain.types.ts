export type PerformanceLevel = 'low' | 'medium' | 'high'

export type SortDirection = 'asc' | 'desc'

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
