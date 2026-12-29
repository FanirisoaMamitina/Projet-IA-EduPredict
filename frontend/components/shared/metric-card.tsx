import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

type MetricTone = 'primary' | 'success' | 'warning' | 'neutral'

const TONE_STYLES: Record<MetricTone, string> = {
  primary: 'bg-primary/10 text-primary-text',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/12 text-warning',
  neutral: 'bg-secondary text-secondary-foreground',
}

/** Seuils de variation : en dessous de 5 %, la tendance est considérée comme neutre. */
const NEUTRAL_THRESHOLD = 5

function trendMagnitude(value: string) {
  const numeric = Number.parseFloat(value.replace(',', '.').replace(/[^\d.-]/g, ''))
  return Number.isFinite(numeric) ? Math.abs(numeric) : 0
}

interface MetricCardProps {
  label: string
  value: string
  unit?: string
  icon: LucideIcon
  hint?: string
  trend?: {
    value: string
    direction: 'up' | 'down'
    positive?: boolean
    description?: string
  }
  tone?: MetricTone
  className?: string
  style?: CSSProperties
}

export function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  hint,
  trend,
  tone = 'primary',
  className,
  style,
}: MetricCardProps) {
  const trendNeutral = trend ? trendMagnitude(trend.value) < NEUTRAL_THRESHOLD : false
  const trendPositive = trend ? (trend.positive ?? trend.direction === 'up') : true
  const TrendIcon = trendNeutral
    ? Minus
    : trend?.direction === 'up'
      ? ArrowUpRight
      : ArrowDownRight

  const trendBadgeClass = trendNeutral
    ? 'bg-muted text-muted-foreground'
    : trendPositive
      ? 'bg-level-high/12 text-level-high'
      : 'bg-destructive/10 text-destructive'

  return (
    <article
      className={cn(
        'animate-rise group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-card-hover',
        className,
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
        <span className={cn('grid size-9 place-items-center rounded-xl', TONE_STYLES[tone])}>
          <Icon className="size-4.5" aria-hidden />
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-foreground">
          {value}
          {unit && (
            <span className="ml-1 text-[0.6em] font-medium tracking-normal text-muted-foreground">
              {unit}
            </span>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          {trend && (
            <span
              title={trend.description ?? 'vs semaine précédente'}
              className={cn(
                'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                trendBadgeClass,
              )}
            >
              <TrendIcon className="size-3" aria-hidden />
              {trend.value}
              <span className="sr-only"> ({trend.description ?? 'vs semaine précédente'})</span>
            </span>
          )}
          {hint && <span className="text-muted-foreground">{hint}</span>}
        </div>
      </div>
    </article>
  )
}
