'use client'

import { Cell, Pie, PieChart } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { LEVEL_META, LEVEL_ORDER } from '@/lib/constants/prediction-options'
import type { PerformanceLevel } from '@/lib/types/domain.types'
import { cn, formatNumber } from '@/lib/utils'

export interface LevelDistributionDatum {
  level: PerformanceLevel
  count: number
}

const CHART_CONFIG: ChartConfig = {
  low: { label: LEVEL_META.low.label, color: LEVEL_META.low.color },
  medium: { label: LEVEL_META.medium.label, color: LEVEL_META.medium.color },
  high: { label: LEVEL_META.high.label, color: LEVEL_META.high.color },
}

interface LevelDistributionChartProps {
  data: LevelDistributionDatum[]
  className?: string
}

export function LevelDistributionChart({ data, className }: LevelDistributionChartProps) {
  const reducedMotion = useReducedMotion()
  const total = data.reduce((sum, item) => sum + item.count, 0)
  const ordered = LEVEL_ORDER.map(
    (level) => data.find((item) => item.level === level) ?? { level, count: 0 },
  )

  const ariaLabel = `Répartition des niveaux sur ${formatNumber(total)} prédictions : ${ordered
    .map(
      (item) =>
        `${LEVEL_META[item.level].shortLabel} ${item.count} (${total > 0 ? Math.round((item.count / total) * 100) : 0} %)`,
    )
    .join(', ')}.`

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn('flex flex-col items-center gap-6 sm:flex-row sm:gap-8', className)}
    >
      <div className="relative h-[210px] w-[210px] shrink-0">
        <ChartContainer config={CHART_CONFIG} className="aspect-auto h-full w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="level" hideLabel indicator="line" />} />
            <Pie
              data={ordered}
              dataKey="count"
              nameKey="level"
              innerRadius="68%"
              outerRadius="94%"
              paddingAngle={3}
              cornerRadius={6}
              stroke="var(--card)"
              strokeWidth={3}
              isAnimationActive={!reducedMotion}
            >
              {ordered.map((item) => (
                <Cell key={item.level} fill={LEVEL_META[item.level].color} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-foreground">
            {formatNumber(total)}
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-muted-foreground">prédictions</span>
        </div>
      </div>

      <ul className="w-full flex-1 space-y-4">
        {ordered.map((item) => {
          const meta = LEVEL_META[item.level]
          const share = total > 0 ? item.count / total : 0
          return (
            <li key={item.level} className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 font-medium text-foreground">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                    aria-hidden
                  />
                  {meta.shortLabel}
                </span>
                <span className="whitespace-nowrap tabular-nums text-muted-foreground">
                  <span className="font-semibold text-foreground">{formatNumber(item.count)}</span>
                  {' · '}
                  {Math.round(share * 100)} %
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${share * 100}%`, backgroundColor: meta.color }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
