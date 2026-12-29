'use client'

import { Gauge, Layers, Target, TriangleAlert } from 'lucide-react'
import { MetricCard } from '@/components/shared/metric-card'
import type { AnalyticsKpis } from '@/features/analytics/types/analytics.types'
import { formatNumber, formatPercent } from '@/lib/utils'

interface AnalyticsMetricsProps {
  kpis: AnalyticsKpis
}

export function AnalyticsMetrics({ kpis }: AnalyticsMetricsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        label="Prédictions analysées"
        value={formatNumber(kpis.totalPredictions)}
        icon={Layers}
        tone="primary"
        hint={`${formatNumber(kpis.averageStudyHours, 1)} h d’étude en moyenne`}
      />
      <MetricCard
        label="Score moyen prédit"
        value={formatNumber(kpis.averageScore, 1)}
        icon={Gauge}
        tone="primary"
        hint={`Confiance moyenne de ${formatPercent(kpis.averageConfidence)}`}
        style={{ animationDelay: '60ms' }}
      />
      <MetricCard
        label="Taux de réussite prévue"
        value={formatNumber(kpis.successRate * 100)}
        unit="%"
        icon={Target}
        tone="success"
        hint="Niveaux moyen et élevé"
        style={{ animationDelay: '120ms' }}
      />
      <MetricCard
        label="Profils à risque"
        value={formatNumber(kpis.atRiskRate * 100)}
        unit="%"
        icon={TriangleAlert}
        tone="warning"
        hint={`${formatNumber(kpis.atRiskCount)} étudiant${kpis.atRiskCount > 1 ? 's' : ''} à accompagner`}
        style={{ animationDelay: '180ms' }}
      />
    </div>
  )
}
