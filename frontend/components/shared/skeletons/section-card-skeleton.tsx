import type { CSSProperties, ReactNode } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface SectionCardSkeletonProps {
  children?: ReactNode
  className?: string
  bodyClassName?: string
  style?: CSSProperties
}

/** Enveloppe identique à SectionCard (en-tête + corps) avec un contenu de chargement. */
export function SectionCardSkeleton({
  children,
  className,
  bodyClassName,
  style,
}: SectionCardSkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'flex min-w-0 flex-col rounded-2xl border border-border bg-card shadow-card',
        className,
      )}
      style={style}
    >
      <div className="space-y-2 px-5 pt-5 sm:px-6 sm:pt-6">
        <Skeleton className="h-4 w-40 bg-muted" />
        <Skeleton className="h-3 w-64 max-w-full bg-muted" />
      </div>
      <div className={cn('flex-1 px-5 py-5 sm:px-6 sm:py-6', bodyClassName)}>{children}</div>
    </div>
  )
}
