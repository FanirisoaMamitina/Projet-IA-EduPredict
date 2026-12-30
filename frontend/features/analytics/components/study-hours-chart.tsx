'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { StudyBucketStat } from '@/features/analytics/types/analytics.types'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { formatNumber } from '@/lib/utils'

const CHART_CONFIG: ChartConfig = {
  averageScore: { label: 'Score moyen', color: 'var(--color-chart-3)' },
}

interface StudyHoursChartProps {
  data: StudyBucketStat[]
}

export function StudyHoursChart({ data }: StudyHoursChartProps) {
  const reducedMotion = useReducedMotion()
  const filled = data.filter((item) => item.count > 0)
  const ariaLabel =
    filled.length > 0
      ? `Score moyen selon le temps d’étude hebdomadaire : ${filled.map((item) => `${item.label} ${formatNumber(item.averageScore, 1)} sur 100`).join(', ')}.`
      : 'Impact du temps d’étude : aucune donnée disponible.'

  return (
    <ChartContainer
      config={CHART_CONFIG}
      role="img"
      aria-label={ariaLabel}
      className="aspect-auto h-[260px] w-full min-w-0 overflow-hidden"
    >
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeOpacity={0.6} strokeDasharray="4 6" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          interval={0}
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
        />
        <YAxis
          domain={[0, 100]}
          tickLine={false}
          axisLine={false}
          width={38}
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
        />
        <ChartTooltip
          cursor={{ fill: 'var(--color-muted)', opacity: 0.55 }}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar
          dataKey="averageScore"
          fill="var(--color-averageScore)"
          radius={[8, 8, 0, 0]}
          maxBarSize={64}
          isAnimationActive={!reducedMotion}
        />
      </BarChart>
    </ChartContainer>
  )
}
