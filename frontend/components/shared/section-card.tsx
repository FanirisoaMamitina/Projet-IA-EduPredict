'use client'

import { useId } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
  style?: CSSProperties
}

export function SectionCard({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
  style,
}: SectionCardProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'animate-rise flex min-w-0 flex-col rounded-2xl border border-border bg-card shadow-card',
        className,
      )}
      style={style}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="space-y-1">
          <h2 id={headingId} className="text-[15px] font-semibold text-foreground">
            {title}
          </h2>
          {description && (
            <p className="max-w-lg text-[13px] leading-relaxed text-muted-foreground text-pretty">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className={cn('flex-1 px-5 py-5 sm:px-6 sm:py-6', bodyClassName)}>{children}</div>
    </section>
  )
}
