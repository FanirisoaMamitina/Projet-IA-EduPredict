'use client'

import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn, formatNumber } from '@/lib/utils'

export interface EvolutionDatum {
  label: string
  predictions: number
  averageScore: number
}

const CHART_CONFIG: ChartConfig = {
  predictions: { label: 'Prédictions', color: 'var(--color-chart-1)' },
  averageScore: { label: 'Score moyen', color: 'var(--color-chart-score)' },
}

function buildAriaLabel(data: EvolutionDatum[]) {
  if (data.length === 0) return 'Évolution des prédictions : aucune donnée disponible.'

  const total = data.reduce((sum, point) => sum + point.predictions, 0)
  const last = data[data.length - 1]
  const scores = data.filter((point) => point.averageScore > 0).map((point) => point.averageScore)
  const minScore = scores.length > 0 ? Math.min(...scores) : 0
  const maxScore = scores.length > 0 ? Math.max(...scores) : 0

  return `Évolution des prédictions sur ${data.length} périodes : ${total} prédictions au total, ${last.predictions} sur la dernière période. Score moyen compris entre ${formatNumber(minScore, 1)} et ${formatNumber(maxScore, 1)} sur 100.`
}

interface PredictionEvolutionChartProps {
  data: EvolutionDatum[]
  showScore?: boolean
  className?: string
  height?: number
}

export function PredictionEvolutionChart({
  data,
  showScore = true,
  className,
  height = 260,
}: PredictionEvolutionChartProps) {
  const reducedMotion = useReducedMotion()

  return (
    <ChartContainer
      config={CHART_CONFIG}
      role="img"
      aria-label={buildAriaLabel(data)}
      className={cn('aspect-auto w-full min-w-0 overflow-hidden', className)}
      style={{ height }}
    >
      <ComposedChart data={data} margin={{ top: 10, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="evolution-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeOpacity={0.6} strokeDasharray="4 6" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          minTickGap={18}
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
        />
        <YAxis
          yAxisId="count"
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={34}
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
        />
        {showScore && (
          <YAxis
            yAxisId="score"
            orientation="right"
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            width={34}
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          />
        )}
        <ChartTooltip
          cursor={{ stroke: 'var(--border)' }}
          content={<ChartTooltipContent indicator="line" />}
        />
        <Area
          yAxisId="count"
          type="monotone"
          dataKey="predictions"
          stroke="var(--color-predictions)"
          strokeWidth={2.4}
          fill="url(#evolution-fill)"
          isAnimationActive={!reducedMotion}
          activeDot={{
            r: 4,
            strokeWidth: 2,
            stroke: 'var(--color-card)',
            fill: 'var(--color-predictions)',
          }}
        />
        {showScore && (
          <Line
            yAxisId="score"
            type="monotone"
            dataKey="averageScore"
            stroke="var(--color-averageScore)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            isAnimationActive={!reducedMotion}
            activeDot={{
              r: 4,
              strokeWidth: 2,
              stroke: 'var(--color-card)',
              fill: 'var(--color-averageScore)',
            }}
          />
        )}
        <ChartLegend content={<ChartLegendContent />} />
      </ComposedChart>
    </ChartContainer>
  )
}
