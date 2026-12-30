import { ApiError, mockDelay } from '@/lib/api/client'
import { findRecord, listRecords } from '@/lib/api/mock-store'
import type { PaginatedResult, PerformanceLevel } from '@/lib/types/domain.types'
import type { PredictionRecord } from '@/lib/types/prediction.types'
import type { HistoryQuery, HistoryRow, HistorySortField } from '@/features/history/types/history.types'

const LEVEL_WEIGHT: Record<PerformanceLevel, number> = { low: 0, medium: 1, high: 2 }

const SORT_VALUE: Record<HistorySortField, (row: HistoryRow) => number | string> = {
  studentName: (row) => row.studentName.toLowerCase(),
  createdAt: (row) => new Date(row.createdAt).getTime(),
  level: (row) => LEVEL_WEIGHT[row.level],
  score: (row) => row.score,
  confidence: (row) => row.confidence,
}

function toRow(record: PredictionRecord): HistoryRow {
  return {
    id: record.id,
    studentName: record.input.studentName,
    studentCode: record.input.studentCode,
    studyTrack: record.input.studyTrack,
    level: record.level,
    score: record.score,
    predictedGrade: record.predictedGrade,
    confidence: record.confidence,
    createdAt: record.createdAt,
  }
}

export async function listHistoryMock(query: HistoryQuery): Promise<PaginatedResult<HistoryRow>> {
  await mockDelay(300, 620)

  const search = query.search.trim().toLowerCase()

  const filtered = listRecords()
    .map(toRow)
    .filter((row) => (query.level === 'all' ? true : row.level === query.level))
    .filter((row) =>
      search.length === 0
        ? true
        : row.studentName.toLowerCase().includes(search) ||
          row.studentCode.toLowerCase().includes(search),
    )

  const accessor = SORT_VALUE[query.sortBy]
  const direction = query.sortDirection === 'asc' ? 1 : -1
  const sorted = [...filtered].sort((a, b) => {
    const valueA = accessor(a)
    const valueB = accessor(b)
    if (valueA < valueB) return -1 * direction
    if (valueA > valueB) return 1 * direction
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize))
  const page = Math.min(Math.max(query.page, 1), totalPages)
  const start = (page - 1) * query.pageSize

  return {
    items: sorted.slice(start, start + query.pageSize),
    total,
    page,
    pageSize: query.pageSize,
    totalPages,
  }
}

export async function getHistoryDetailMock(id: string): Promise<PredictionRecord> {
  await mockDelay(220, 460)
  const record = findRecord(id)

  if (!record) throw new ApiError('Cette prédiction est introuvable.', 404)
  return record
}
