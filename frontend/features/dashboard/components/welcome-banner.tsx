'use client'

import Link from 'next/link'
import { History, Sparkles } from 'lucide-react'
import { Area, AreaChart, XAxis } from 'recharts'
import { buttonVariants } from '@/components/ui/button'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import type { DashboardSummary, EvolutionPoint } from '@/features/dashboard/types/dashboard.types'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { useAuth } from '@/lib/auth/auth-context'
import { cn } from '@/lib/utils'

const SPARKLINE_CONFIG: ChartConfig = {
  predictions: { label: 'Prédictions', color: 'var(--color-chart-1)' },
}

function Sparkline({ data }: { data: EvolutionPoint[] }) {
  const reducedMotion = useReducedMotion()
  const total = data.reduce((sum, point) => sum + point.predictions, 0)

  return (
    <ChartContainer
      config={SPARKLINE_CONFIG}
      role="img"
      aria-label={`Volume de prédictions sur ${data.length} semaines : ${total} prédictions au total.`}
      className="mt-3 h-[68px] w-full aspect-auto"
    >
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="welcome-spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="label" hide />
        <Area
          type="monotone"
          dataKey="predictions"
          stroke="var(--color-predictions)"
          strokeWidth={2.2}
          fill="url(#welcome-spark-fill)"
          dot={false}
          isAnimationActive={!reducedMotion}
        />
      </AreaChart>
    </ChartContainer>
  )
}

interface WelcomeBannerProps {
  summary?: DashboardSummary
}

export function WelcomeBanner({ summary }: WelcomeBannerProps) {
  const { user } = useAuth()
  const firstName = user?.name.split(' ')[0] ?? ''
  const greeting = new Date().getHours() < 18 ? 'Bonjour' : 'Bonsoir'
  const today = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  return (
    <section className="animate-rise relative overflow-hidden rounded-3xl border border-border bg-card p-6 text-card-foreground sm:p-8">
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-text dark:text-chart-2">
            {today}
          </p>
          <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[36px]">
            {greeting}, {firstName}.
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground text-pretty">
            {summary
              ? summary.predictionsThisWeek > 0
                ? `${summary.predictionsThisWeek} prédiction${summary.predictionsThisWeek > 1 ? 's' : ''} enregistrée${summary.predictionsThisWeek > 1 ? 's' : ''} cette semaine. Poursuivez l’analyse des profils de vos étudiants.`
                : 'Aucune prédiction cette semaine. Lancez une analyse pour suivre vos cohortes.'
              : 'Voici l’état de vos analyses académiques.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/dashboard/predictions"
              className={cn(
                buttonVariants({
                  className:
                    'h-11 rounded-xl bg-foreground px-5 text-[13.5px] font-semibold text-background hover:bg-foreground/90',
                }),
              )}
            >
              <Sparkles className="size-4" aria-hidden />
              Nouvelle prédiction
            </Link>
            <Link
              href="/dashboard/history"
              className={cn(
                buttonVariants({
                  variant: 'outline',
                  className:
                    'h-11 rounded-xl border-input bg-muted/60 px-5 text-[13.5px] font-medium text-foreground hover:bg-accent hover:text-foreground',
                }),
              )}
            >
              <History className="size-4" aria-hidden />
              Consulter l’historique
            </Link>
          </div>
        </div>

        <div className="w-full max-w-[320px] shrink-0 rounded-2xl border border-border bg-muted/40 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
              10 dernières semaines
            </p>
            {summary && (
              <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium tabular-nums text-secondary-foreground">
                {summary.totalPredictions} au total
              </span>
            )}
          </div>
          {summary ? (
            <Sparkline data={summary.evolution} />
          ) : (
            <Skeleton className="mt-3 h-[68px] w-full bg-muted" />
          )}
        </div>
      </div>
    </section>
  )
}
