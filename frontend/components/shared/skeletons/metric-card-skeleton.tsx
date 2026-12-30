import type { CSSProperties } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface MetricCardSkeletonProps {
  className?: string
  style?: CSSProperties
}

/** Reproduit exactement la structure de MetricCard pour éviter tout décalage. */
export function MetricCardSkeleton({ className, style }: MetricCardSkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-card',
        className,
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="mt-1 h-3 w-28 bg-muted" />
        <Skeleton className="size-9 rounded-xl bg-muted" />
      </div>
      <div className="space-y-1.5">
        <Skeleton className="h-[30px] w-20 bg-muted" />
        <Skeleton className="h-3 w-32 bg-muted" />
      </div>
    </div>
  )
}
