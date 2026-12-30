import type { PerformanceLevel, SortDirection } from '@/lib/types/domain.types'
import type { StudyTrack } from '@/lib/types/prediction.types'

export type HistorySortField = 'studentName' | 'createdAt' | 'level' | 'score' | 'confidence'

export type HistoryLevelFilter = PerformanceLevel | 'all'

export interface HistoryQuery {
  search: string
  level: HistoryLevelFilter
  sortBy: HistorySortField
  sortDirection: SortDirection
  page: number
  pageSize: number
}

export interface HistoryRow {
  id: string
  studentName: string
  studentCode: string
  studyTrack: StudyTrack
  level: PerformanceLevel
  score: number
  predictedGrade: number
  confidence: number
  createdAt: string
}
