'use client'

import Link from 'next/link'
import { ChartColumn, RefreshCw, Sparkles, TriangleAlert } from 'lucide-react'
import { LevelDistributionChart } from '@/components/shared/charts/level-distribution-chart'
import { PredictionEvolutionChart } from '@/components/shared/charts/prediction-evolution-chart'
import { EmptyState } from '@/components/shared/empty-state'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { MetricCardSkeleton } from '@/components/shared/skeletons/metric-card-skeleton'
import { SectionCardSkeleton } from '@/components/shared/skeletons/section-card-skeleton'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AnalyticsMetrics } from '@/features/analytics/components/analytics-metrics'
import { CategoryComparisonChart } from '@/features/analytics/components/category-comparison-chart'
import { InsightsCard } from '@/features/analytics/components/insights-card'
import { StudyHoursChart } from '@/features/analytics/components/study-hours-chart'
import { useAnalytics } from '@/features/analytics/hooks/use-analytics'
import type { AnalyticsPeriod } from '@/features/analytics/types/analytics.types'
import { cn } from '@/lib/utils'

function AnalyticsSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <span className="sr-only">Chargement des analyses…</span>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <MetricCardSkeleton key={index} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <SectionCardSkeleton>
          <Skeleton className="h-[312px] w-full rounded-xl bg-muted" />
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <Skeleton className="size-[210px] shrink-0 rounded-full bg-muted" />
            <div className="w-full flex-1 space-y-5">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <Skeleton className="h-3.5 w-24 bg-muted" />
                    <Skeleton className="h-3.5 w-16 bg-muted" />
                  </div>
                  <Skeleton className="h-1.5 w-full rounded-full bg-muted" />
                </div>
              ))}
            </div>
          </div>
        </SectionCardSkeleton>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <SectionCardSkeleton key={index}>
            <Skeleton className="h-[312px] w-full rounded-xl bg-muted" />
          </SectionCardSkeleton>
        ))}
      </div>

      <SectionCardSkeleton bodyClassName="grid gap-4 px-5 py-5 sm:px-6 sm:py-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex gap-3.5 rounded-2xl border border-border bg-muted/30 p-4">
            <Skeleton className="size-9 shrink-0 rounded-xl bg-muted" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-32 bg-muted" />
              <Skeleton className="h-3 w-full bg-muted" />
              <Skeleton className="h-3 w-4/5 bg-muted" />
            </div>
          </div>
        ))}
      </SectionCardSkeleton>
    </div>
  )
}

export function AnalyticsPage() {
  const { period, setPeriod, overview, isLoading, isValidating, error, retry } = useAnalytics()

  const periodToggle = (
    <Tabs value={period} onValueChange={(value) => setPeriod(value as AnalyticsPeriod)}>
      <TabsList className="h-10 rounded-xl p-1">
        <TabsTrigger value="weekly" className="rounded-lg px-3.5 text-xs">
          Par semaine
        </TabsTrigger>
        <TabsTrigger value="monthly" className="rounded-lg px-3.5 text-xs">
          Par mois
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )

  const hasPredictions = (overview?.kpis.totalPredictions ?? 0) > 0

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analyses"
        title="Comprendre les tendances académiques"
        description="Répartition des niveaux, évolution des prédictions et comparaison des filières et des habitudes d’étude."
        actions={periodToggle}
      />

      {error && !overview ? (
        <EmptyState
          icon={TriangleAlert}
          title="Impossible de charger les analyses"
          description={`Une erreur est survenue lors du chargement des statistiques. ${error.message}`}
          action={
            <Button variant="outline" onClick={retry} className="h-10 rounded-xl">
              <RefreshCw className="size-4" aria-hidden />
              Réessayer
            </Button>
          }
        />
      ) : null}

      {!overview && !error ? <AnalyticsSkeleton /> : null}

      {overview && !hasPredictions ? (
        <>
          <AnalyticsMetrics kpis={overview.kpis} />
          <EmptyState
            icon={ChartColumn}
            title="Pas encore de données à analyser"
            description="Les graphiques et les tendances apparaîtront dès la première prédiction enregistrée."
            action={
              <Link href="/dashboard/predictions" className={buttonVariants({ className: 'h-10 rounded-xl px-4' })}>
                <Sparkles className="size-4" aria-hidden />
                Nouvelle prédiction
              </Link>
            }
          />
        </>
      ) : null}

      {overview && hasPredictions ? (
        <div className={cn('space-y-6 transition-opacity duration-200 ease-out', isValidating && 'opacity-70')}>
          <AnalyticsMetrics kpis={overview.kpis} />

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <SectionCard
              title={period === 'weekly' ? 'Évolution hebdomadaire' : 'Évolution mensuelle'}
              description={
                period === 'weekly'
                  ? 'Nombre de prédictions et score moyen par semaine sur 10 semaines.'
                  : 'Nombre de prédictions et score moyen par mois sur 6 mois.'
              }
              style={{ animationDelay: '100ms' }}
            >
              <PredictionEvolutionChart data={overview.evolution} />
            </SectionCard>

            <SectionCard
              title="Répartition des niveaux"
              description="Part des prédictions faibles, moyennes et élevées."
              style={{ animationDelay: '160ms' }}
            >
              <LevelDistributionChart data={overview.levelDistribution} className="h-full" />
            </SectionCard>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <SectionCard
              title="Comparaison des filières"
              description="Score moyen prédit pour chaque filière (sur 100)."
              style={{ animationDelay: '200ms' }}
            >
              <CategoryComparisonChart data={overview.trackComparison} />
            </SectionCard>

            <SectionCard
              title="Impact du temps d’étude"
              description="Score moyen prédit selon les heures de travail personnel hebdomadaire."
              style={{ animationDelay: '240ms' }}
            >
              <StudyHoursChart data={overview.studyHoursImpact} />
            </SectionCard>
          </div>

          <InsightsCard insights={overview.insights} />
        </div>
      ) : null}
    </div>
  )
}
