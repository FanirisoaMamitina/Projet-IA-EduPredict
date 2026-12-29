'use client'

import Link from 'next/link'
import { RefreshCw, Sparkles, TriangleAlert } from 'lucide-react'
import { EmptyState } from '@/components/shared/empty-state'
import { LevelDistributionChart } from '@/components/shared/charts/level-distribution-chart'
import { PredictionEvolutionChart } from '@/components/shared/charts/prediction-evolution-chart'
import { SectionCard } from '@/components/shared/section-card'
import { MetricCardSkeleton } from '@/components/shared/skeletons/metric-card-skeleton'
import { SectionCardSkeleton } from '@/components/shared/skeletons/section-card-skeleton'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { DashboardMetrics } from '@/features/dashboard/components/dashboard-metrics'
import { QuickLinksCard } from '@/features/dashboard/components/quick-links-card'
import { RecentActivityCard } from '@/features/dashboard/components/recent-activity-card'
import { WelcomeBanner } from '@/features/dashboard/components/welcome-banner'
import { useDashboard } from '@/features/dashboard/hooks/use-dashboard'

function DashboardSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <span className="sr-only">Chargement de la vue d’ensemble…</span>

      {/* Bandeau de bienvenue */}
      <div className="flex flex-col gap-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl space-y-4">
          <Skeleton className="h-3 w-36 bg-muted" />
          <Skeleton className="h-9 w-64 max-w-full bg-muted" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full max-w-lg bg-muted" />
            <Skeleton className="h-4 w-3/4 bg-muted" />
          </div>
          <div className="flex gap-3 pt-1">
            <Skeleton className="h-11 w-48 rounded-xl bg-muted" />
            <Skeleton className="h-11 w-52 rounded-xl bg-muted" />
          </div>
        </div>
        <div className="w-full max-w-[320px] shrink-0 space-y-3 rounded-2xl border border-border bg-muted/40 p-4">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-3 w-32 bg-muted" />
            <Skeleton className="h-4 w-20 rounded-full bg-muted" />
          </div>
          <Skeleton className="h-[68px] w-full bg-muted" />
        </div>
      </div>

      {/* Indicateurs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <MetricCardSkeleton key={index} />
        ))}
      </div>

      {/* Graphiques */}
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

      {/* Activité + accès rapides */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <SectionCardSkeleton bodyClassName="px-0 py-2 sm:px-0 sm:py-2">
          <ul>
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className="flex items-center gap-3.5 border-b border-border px-5 py-3.5 last:border-0 sm:px-6">
                <Skeleton className="size-9 shrink-0 rounded-xl bg-muted" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-32 bg-muted" />
                  <Skeleton className="h-3 w-40 bg-muted" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full bg-muted" />
              </li>
            ))}
          </ul>
        </SectionCardSkeleton>
        <SectionCardSkeleton bodyClassName="px-3 py-3 sm:px-3 sm:py-3">
          <ul className="space-y-1.5">
            {Array.from({ length: 3 }).map((_, index) => (
              <li key={index} className="flex items-center gap-3.5 rounded-xl px-3 py-3">
                <Skeleton className="size-10 shrink-0 rounded-xl bg-muted" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-32 bg-muted" />
                  <Skeleton className="h-3 w-48 bg-muted" />
                </div>
              </li>
            ))}
          </ul>
        </SectionCardSkeleton>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const { summary, isLoading, error, retry } = useDashboard()

  if (error && !summary) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="Impossible de charger la vue d’ensemble"
        description={`Une erreur est survenue lors du chargement des données. ${error.message}`}
        action={
          <Button variant="outline" onClick={retry} className="h-10 rounded-xl">
            <RefreshCw className="size-4" aria-hidden />
            Réessayer
          </Button>
        }
      />
    )
  }

  if (isLoading || !summary) {
    return <DashboardSkeleton />
  }

  const hasPredictions = summary.totalPredictions > 0

  return (
    <div className="space-y-6">
      <WelcomeBanner summary={summary} />

      <DashboardMetrics summary={summary} />

      {!hasPredictions ? (
        <EmptyState
          icon={Sparkles}
          title="Aucune prédiction enregistrée"
          description="Lancez une première analyse pour voir apparaître l’évolution des prédictions, la répartition des niveaux et l’activité récente."
          action={
            <Link href="/dashboard/predictions" className={buttonVariants({ className: 'h-10 rounded-xl px-4' })}>
              <Sparkles className="size-4" aria-hidden />
              Nouvelle prédiction
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <SectionCard
              title="Évolution des prédictions"
              description="Volume hebdomadaire sur les 10 dernières semaines."
              style={{ animationDelay: '120ms' }}
            >
              <PredictionEvolutionChart data={summary.evolution} showScore={false} />
            </SectionCard>

            <SectionCard
              title="Répartition des niveaux"
              description="Distribution des prédictions par niveau de risque."
              style={{ animationDelay: '180ms' }}
            >
              <LevelDistributionChart data={summary.levelDistribution} className="h-full" />
            </SectionCard>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <RecentActivityCard items={summary.recentActivity} />
            <QuickLinksCard />
          </div>
        </>
      )}
    </div>
  )
}
