import type { CSSProperties } from 'react'
import { LEVEL_META } from '@/lib/constants/prediction-options'
import type { PerformanceLevel } from '@/lib/types/domain.types'
import { cn, formatNumber } from '@/lib/utils'

interface ScoreGaugeProps {
  score: number
  level: PerformanceLevel
  size?: 'sm' | 'lg'
  className?: string
  caption?: string
}

export function ScoreGauge({ score, level, size = 'lg', className, caption = 'score sur 100' }: ScoreGaugeProps) {
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const safeScore = Math.min(Math.max(score, 0), 100)
  const offset = circumference * (1 - safeScore / 100)

  return (
    <div
      className={cn('relative grid shrink-0 place-items-center', size === 'lg' ? 'size-44' : 'size-28', className)}
      role="img"
      aria-label={`Score : ${formatNumber(score, 1)} sur 100, niveau ${LEVEL_META[level].shortLabel.toLowerCase()}`}
    >
      <svg viewBox="0 0 144 144" className="size-full -rotate-90">
        <circle cx="72" cy="72" r={radius} fill="none" stroke="var(--muted)" strokeWidth="10" />
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke={LEVEL_META[level].color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="animate-draw"
          style={
            {
              '--dash-length': circumference,
              '--dash-offset': offset,
            } as CSSProperties
          }
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
        <span
          className={cn(
            'font-semibold leading-none tracking-[-0.04em] tabular-nums text-foreground',
            size === 'lg' ? 'text-[40px]' : 'text-2xl',
          )}
        >
          {formatNumber(score, 1)}
        </span>
        <span className={cn('font-medium text-muted-foreground', size === 'lg' ? 'text-xs' : 'text-[11px]')}>
          {caption}
        </span>
      </div>
    </div>
  )
}
