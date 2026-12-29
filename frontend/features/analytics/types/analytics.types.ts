import type { LevelDistributionDatum } from '@/components/shared/charts/level-distribution-chart'

export type AnalyticsPeriod = 'weekly' | 'monthly'

export interface AnalyticsEvolutionPoint {
  label: string
  predictions: number
  averageScore: number
}

export interface AnalyticsKpis {
  totalPredictions: number
  averageScore: number
  successRate: number
  atRiskRate: number
  atRiskCount: number
  averageConfidence: number
  averageStudyHours: number
}

export interface CategoryStat {
  key: string
  label: string
  averageScore: number
  count: number
  successRate: number
}

export interface StudyBucketStat {
  label: string
  averageScore: number
  count: number
}

export interface AnalyticsInsight {
  title: string
  description: string
  tone: 'primary' | 'success' | 'warning'
}

export interface AnalyticsOverview {
  period: AnalyticsPeriod
  kpis: AnalyticsKpis
  levelDistribution: LevelDistributionDatum[]
  evolution: AnalyticsEvolutionPoint[]
  trackComparison: CategoryStat[]
  studyHoursImpact: StudyBucketStat[]
  insights: AnalyticsInsight[]
}
