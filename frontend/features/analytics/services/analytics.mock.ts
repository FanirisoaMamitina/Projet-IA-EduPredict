import { mockDelay } from '@/lib/api/client'
import {
  buildMonthlyEvolution,
  buildWeeklyEvolution,
  listRecords,
} from '@/lib/api/mock-store'
import { LEVEL_ORDER, TRACK_OPTIONS } from '@/lib/constants/prediction-options'
import type { PredictionRecord } from '@/lib/types/prediction.types'
import type {
  AnalyticsInsight,
  AnalyticsOverview,
  AnalyticsPeriod,
  CategoryStat,
} from '@/features/analytics/types/analytics.types'
import { average } from '@/lib/utils'

const round1 = (value: number) => Math.round(value * 10) / 10
const SUCCESS_THRESHOLD = 45

const STUDY_BUCKETS = [
  { label: '0–5 h', min: 0, max: 5 },
  { label: '6–10 h', min: 6, max: 10 },
  { label: '11–15 h', min: 11, max: 15 },
  { label: '16 h et +', min: 16, max: 99 },
]

function buildTrackComparison(records: PredictionRecord[]): CategoryStat[] {
  return TRACK_OPTIONS.map((option) => {
    const subset = records.filter((record) => record.input.studyTrack === option.value)
    const successes = subset.filter((record) => record.score >= SUCCESS_THRESHOLD).length

    return {
      key: option.value,
      label: option.label,
      averageScore: subset.length > 0 ? round1(average(subset.map((record) => record.score))) : 0,
      count: subset.length,
      successRate: subset.length > 0 ? successes / subset.length : 0,
    }
  })
}

function buildStudyBuckets(records: PredictionRecord[]) {
  return STUDY_BUCKETS.map((bucket) => {
    const subset = records.filter(
      (record) =>
        record.input.studyHoursWeekly >= bucket.min && record.input.studyHoursWeekly <= bucket.max,
    )

    return {
      label: bucket.label,
      averageScore: subset.length > 0 ? round1(average(subset.map((record) => record.score))) : 0,
      count: subset.length,
    }
  })
}

function buildInsights(
  records: PredictionRecord[],
  tracks: CategoryStat[],
  buckets: ReturnType<typeof buildStudyBuckets>,
  atRiskRate: number,
): AnalyticsInsight[] {
  const insights: AnalyticsInsight[] = []

  const rankedTracks = [...tracks].filter((track) => track.count >= 3).sort((a, b) => b.averageScore - a.averageScore)
  if (rankedTracks.length >= 2) {
    const best = rankedTracks[0]
    const worst = rankedTracks[rankedTracks.length - 1]
    insights.push({
      title: `${best.label} en tête`,
      description: `Cette filière obtient le score moyen le plus élevé (${best.averageScore}/100), soit ${round1(best.averageScore - worst.averageScore)} points de plus que ${worst.label.toLowerCase()}.`,
      tone: 'primary',
    })
  }

  const lowBucket = buckets[0]
  const highBucket = buckets[buckets.length - 1]
  if (lowBucket.count > 0 && highBucket.count > 0) {
    const gap = round1(highBucket.averageScore - lowBucket.averageScore)
    insights.push({
      title: 'Le temps d’étude pèse sur le score',
      description: `Les étudiants qui travaillent ${highBucket.label.toLowerCase()} par semaine devancent ceux qui étudient ${lowBucket.label.toLowerCase()} de ${gap} points en moyenne.`,
      tone: gap >= 5 ? 'success' : 'primary',
    })
  }

  insights.push({
    title: `${Math.round(atRiskRate * 100)} % de profils à accompagner`,
    description: `Sur ${records.length} prédictions, ${Math.round(atRiskRate * records.length)} présentent un niveau faible. Priorisez les entretiens et les dispositifs de soutien pour ces étudiants.`,
    tone: atRiskRate > 0.25 ? 'warning' : 'success',
  })

  return insights
}

export async function fetchAnalyticsMock(period: AnalyticsPeriod): Promise<AnalyticsOverview> {
  await mockDelay(400, 760)
  const records = listRecords()
  const total = records.length

  const levelDistribution = LEVEL_ORDER.map((level) => ({
    level,
    count: records.filter((record) => record.level === level).length,
  }))

  const atRiskCount = records.filter((record) => record.level === 'low').length
  const successCount = records.filter((record) => record.score >= SUCCESS_THRESHOLD).length
  const tracks = buildTrackComparison(records)
  const buckets = buildStudyBuckets(records)
  const atRiskRate = total > 0 ? atRiskCount / total : 0

  return {
    period,
    kpis: {
      totalPredictions: total,
      averageScore: total > 0 ? round1(average(records.map((record) => record.score))) : 0,
      successRate: total > 0 ? successCount / total : 0,
      atRiskRate,
      atRiskCount,
      averageConfidence: total > 0 ? average(records.map((record) => record.confidence)) : 0,
      averageStudyHours: total > 0 ? round1(average(records.map((record) => record.input.studyHoursWeekly))) : 0,
    },
    levelDistribution,
    evolution: period === 'weekly' ? buildWeeklyEvolution(records, 10) : buildMonthlyEvolution(records, 6),
    trackComparison: tracks,
    studyHoursImpact: buckets,
    insights: buildInsights(records, tracks, buckets, atRiskRate),
  }
}
