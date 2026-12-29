'use client'

import { Lightbulb } from 'lucide-react'
import type { Recommendation } from '@/features/predictions/types/prediction.types'
import { cn } from '@/lib/utils'

const PRIORITY_META: Record<Recommendation['priority'], { label: string; className: string }> = {
  high: { label: 'Prioritaire', className: 'border-level-low/25 bg-level-low/10 text-level-low' },
  medium: { label: 'À suivre', className: 'border-primary/20 bg-primary/10 text-primary-text' },
  low: { label: 'Point fort', className: 'border-level-high/25 bg-level-high/10 text-level-high' },
}

interface ResultRecommendationsProps {
  recommendations: Recommendation[]
}

export function ResultRecommendations({ recommendations }: ResultRecommendationsProps) {
  return (
    <section
      aria-labelledby="recommendations-heading"
      className="animate-rise rounded-2xl border border-border bg-card p-6 shadow-card"
      style={{ animationDelay: '200ms' }}
    >
      <header className="mb-5 space-y-1">
        <h2 id="recommendations-heading" className="text-[15px] font-semibold text-foreground">
          Pistes d’accompagnement
        </h2>
        <p className="text-[13px] text-muted-foreground">
          Générées à partir des facteurs défavorables détectés par le modèle.
        </p>
      </header>

      <ul className="space-y-3">
        {recommendations.map((recommendation) => {
          const priority = PRIORITY_META[recommendation.priority]
          return (
            <li
              key={recommendation.title}
              className="flex gap-3.5 rounded-xl border border-border bg-muted/30 p-4"
            >
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-card text-primary-text ring-1 ring-border">
                <Lightbulb className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13.5px] font-semibold text-foreground">{recommendation.title}</p>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap',
                      priority.className,
                    )}
                  >
                    {priority.label}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                  {recommendation.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
