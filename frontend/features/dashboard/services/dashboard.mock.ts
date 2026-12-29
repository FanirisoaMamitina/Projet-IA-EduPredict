import { buildWeeklyEvolution, listRecords } from '@/lib/api/mock-store'
import { mockDelay } from '@/lib/api/client'
import { LEVEL_ORDER } from '@/lib/constants/prediction-options'
import type { PredictionRecord } from '@/lib/types/prediction.types'
import type { DashboardSummary, EvolutionPoint } from '@/features/dashboard/types/dashboard.types'
import { average } from '@/lib/utils'

const WEEK_MS = 7 * 86_400_000

export function buildEvolution(records: PredictionRecord[], weeks = 10): EvolutionPoint[] {
  return buildWeeklyEvolution(records, weeks)
}

export function buildDashboardSummary(records: PredictionRecord[]): DashboardSummary {
  const now = Date.now()
  const total = records.length
  const students = new Set(records.map((record) => record.input.studentName.trim().toLowerCase()))
  const highCount = records.filter((record) => record.level === 'high').length

  const levelDistribution = LEVEL_ORDER.map((level) => ({
    level,
    count: records.filter((record) => record.level === level).length,
  }))

  const countBetween = (fromMs: number, toMs: number) =>
    records.filter((record) => {
      const time = new Date(record.createdAt).getTime()
      return time >= fromMs && time < toMs
    }).length

  return {
    totalPredictions: total,
    totalStudents: students.size,
    averageScore: total > 0 ? Math.round(average(records.map((record) => record.score)) * 10) / 10 : 0,
    highLevelRate: total > 0 ? highCount / total : 0,
    confidenceAverage: total > 0 ? average(records.map((record) => record.confidence)) : 0,
    predictionsThisWeek: countBetween(now - WEEK_MS, now + 1),
    predictionsLastWeek: countBetween(now - 2 * WEEK_MS, now - WEEK_MS),
    levelDistribution,
    evolution: buildEvolution(records),
    recentActivity: records.slice(0, 6).map((record) => ({
      id: record.id,
      studentName: record.input.studentName,
      studentCode: record.input.studentCode,
      level: record.level,
      score: record.score,
      createdAt: record.createdAt,
    })),
  }
}

export async function fetchDashboardMock(): Promise<DashboardSummary> {
  await mockDelay(380, 700)
  return buildDashboardSummary(listRecords())
}
