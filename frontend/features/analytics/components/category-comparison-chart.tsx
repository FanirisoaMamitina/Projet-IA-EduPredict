'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { CategoryStat } from '@/features/analytics/types/analytics.types'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { formatNumber } from '@/lib/utils'

const CHART_CONFIG: ChartConfig = {
  averageScore: { label: 'Score moyen', color: 'var(--color-chart-1)' },
}

const SHORT_LABELS: Record<string, string> = {
  'Économie & gestion': 'Économie',
}

interface CategoryComparisonChartProps {
  data: CategoryStat[]
}

export function CategoryComparisonChart({ data }: CategoryComparisonChartProps) {
  const reducedMotion = useReducedMotion()
  const ranked = [...data].filter((item) => item.count > 0).sort((a, b) => b.averageScore - a.averageScore)
  const ariaLabel =
    ranked.length > 0
      ? `Score moyen par filière : ${ranked.map((item) => `${item.label} ${formatNumber(item.averageScore, 1)} sur 100`).join(', ')}.`
      : 'Comparaison des filières : aucune donnée disponible.'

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
          tickFormatter={(value: string) => SHORT_LABELS[value] ?? value}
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
