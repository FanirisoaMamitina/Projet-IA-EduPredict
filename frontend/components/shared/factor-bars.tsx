'use client'

import type { PredictionFactor } from '@/lib/types/prediction.types'
import { cn, formatNumber } from '@/lib/utils'

interface FactorBarsProps {
  factors: PredictionFactor[]
  maxVisible?: number
  className?: string
}

export function FactorBars({ factors, maxVisible = 6, className }: FactorBarsProps) {
  const visible = factors.slice(0, maxVisible)
  const maxImpact = Math.max(...visible.map((factor) => Math.abs(factor.impact)), 1)

  return (
    <div className={cn('flex flex-col', className)}>
      <div className="mb-4 flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-level-high" aria-hidden />
          Favorable
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-level-low" aria-hidden />
          Défavorable
        </span>
      </div>

      <ul className="space-y-4">
        {visible.map((factor) => {
          const positive = factor.impact >= 0
          const width = Math.max((Math.abs(factor.impact) / maxImpact) * 50, 2)

          return (
            <li key={factor.key}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-medium text-foreground">{factor.label}</span>
                <span
                  className={cn(
                    'font-mono text-xs font-medium tabular-nums',
                    positive ? 'text-level-high' : 'text-level-low',
                  )}
                >
                  {positive ? '+' : '−'}
                  {formatNumber(Math.abs(factor.impact), 1)} pts
                </span>
              </div>
              <div
                className="relative h-2 overflow-hidden rounded-full bg-muted"
                role="img"
                aria-label={`${factor.label} : ${positive ? 'favorable' : 'défavorable'} de ${formatNumber(Math.abs(factor.impact), 1)} points. ${factor.detail}`}
              >
                <span className="absolute inset-y-0 left-1/2 z-10 w-px bg-border" aria-hidden />
                <span
                  className={cn(
                    'absolute inset-y-0 rounded-full',
                    positive ? 'left-1/2 bg-level-high' : 'right-1/2 bg-level-low',
                  )}
                  style={{ width: `${width}%` }}
                  aria-hidden
                />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{factor.detail}</p>
            </li>
          )
        })}
      </ul>

      {factors.length > maxVisible && (
        <p className="mt-5 text-xs text-muted-foreground">
          + {factors.length - maxVisible} autres variables intégrées au calcul du score.
        </p>
      )}
    </div>
  )
}
