import type { PerformanceLevel } from '@/lib/types/domain.types'

export interface LevelDistributionItem {
  level: PerformanceLevel
  count: number
}

export interface EvolutionPoint {
  label: string
  predictions: number
  averageScore: number
}

export interface RecentActivityItem {
  id: string
  studentName: string
  studentCode: string
  level: PerformanceLevel
  score: number
  createdAt: string
}

export interface DashboardSummary {
  totalPredictions: number
  totalStudents: number
  averageScore: number
  highLevelRate: number
  confidenceAverage: number
  predictionsThisWeek: number
  predictionsLastWeek: number
  levelDistribution: LevelDistributionItem[]
  evolution: EvolutionPoint[]
  recentActivity: RecentActivityItem[]
}
