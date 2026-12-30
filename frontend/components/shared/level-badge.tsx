import { LEVEL_META } from '@/lib/constants/prediction-options'
import type { PerformanceLevel } from '@/lib/types/domain.types'
import { cn } from '@/lib/utils'

const LEVEL_STYLES: Record<PerformanceLevel, string> = {
  low: 'border-level-low/25 bg-level-low/10 text-level-low',
  medium: 'border-level-medium/25 bg-level-medium/10 text-level-medium',
  high: 'border-level-high/25 bg-level-high/10 text-level-high',
}

const DOT_STYLES: Record<PerformanceLevel, string> = {
  low: 'bg-level-low',
  medium: 'bg-level-medium',
  high: 'bg-level-high',
}

interface LevelBadgeProps {
  level: PerformanceLevel
  size?: 'sm' | 'default'
  className?: string
}

export function LevelBadge({ level, size = 'default', className }: LevelBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        LEVEL_STYLES[level],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', DOT_STYLES[level])} aria-hidden />
      {LEVEL_META[level].shortLabel}
    </span>
  )
}
