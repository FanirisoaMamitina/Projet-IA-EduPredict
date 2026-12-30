'use client'

import { Lightbulb, TrendingUp, TriangleAlert } from 'lucide-react'
import { SectionCard } from '@/components/shared/section-card'
import type { AnalyticsInsight } from '@/features/analytics/types/analytics.types'

const TONE_STYLES: Record<AnalyticsInsight['tone'], { tile: string; icon: typeof Lightbulb }> = {
  primary: { tile: 'bg-primary/10 text-primary-text', icon: TrendingUp },
  success: { tile: 'bg-level-high/12 text-level-high', icon: Lightbulb },
  warning: { tile: 'bg-level-low/12 text-level-low', icon: TriangleAlert },
}

interface InsightsCardProps {
  insights: AnalyticsInsight[]
}

export function InsightsCard({ insights }: InsightsCardProps) {
  return (
    <SectionCard
      title="Lecture des résultats"
      description="Points saillants calculés automatiquement à partir des prédictions enregistrées."
      style={{ animationDelay: '280ms' }}
      bodyClassName="grid gap-4 px-5 py-5 sm:px-6 sm:py-6 md:grid-cols-3"
    >
      {insights.map((insight) => {
        const style = TONE_STYLES[insight.tone]
        const Icon = style.icon

        return (
          <article
            key={insight.title}
            className="flex gap-3.5 rounded-2xl border border-border bg-muted/30 p-4"
          >
            <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl ${style.tile}`}>
              <Icon className="size-4" aria-hidden />
            </span>
            <div className="space-y-1">
              <h3 className="text-[13.5px] font-semibold leading-snug text-foreground text-balance">
                {insight.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
                {insight.description}
              </p>
            </div>
          </article>
        )
      })}
    </SectionCard>
  )
}
