'use client'

import { Gauge, Layers, Medal, Users } from 'lucide-react'
import { MetricCard } from '@/components/shared/metric-card'
import type { DashboardSummary } from '@/features/dashboard/types/dashboard.types'
import { formatNumber } from '@/lib/utils'

interface DashboardMetricsProps {
  summary: DashboardSummary
}

export function DashboardMetrics({ summary }: DashboardMetricsProps) {
  const delta = summary.predictionsThisWeek - summary.predictionsLastWeek
  const deltaPercent =
    summary.predictionsLastWeek > 0
      ? Math.round((delta / summary.predictionsLastWeek) * 100)
      : delta === 0
        ? 0
        : 100

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        label="Total des prédictions"
        value={formatNumber(summary.totalPredictions)}
        icon={Layers}
        tone="primary"
        trend={{
          value: `${deltaPercent > 0 ? '+' : ''}${deltaPercent} %`,
          direction: delta >= 0 ? 'up' : 'down',
          positive: delta >= 0,
          description: 'vs semaine précédente',
        }}
        hint={`${summary.predictionsThisWeek} cette semaine`}
      />
      <MetricCard
        label="Risque faible"
        value={formatNumber(summary.levelDistribution.find((i) => i.level === 'high')?.count ?? 0)}
        icon={Medal}
        tone="success"
      />
      <MetricCard
        label="Risque moyen"
        value={formatNumber(summary.levelDistribution.find((i) => i.level === 'medium')?.count ?? 0)}
        icon={Gauge}
        tone="primary"
      />
      <MetricCard
        label="Risque élevé"
        value={formatNumber(summary.levelDistribution.find((i) => i.level === 'low')?.count ?? 0)}
        icon={Users}
        tone="neutral"
      />
    </div>
  )
}
