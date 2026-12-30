'use client'

import { useId } from 'react'
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface FormSectionProps {
  index: number
  icon: LucideIcon
  title: string
  description: string
  children: ReactNode
}

export function FormSection({ index, icon: Icon, title, description, children }: FormSectionProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-border px-5 py-6 last-of-type:border-b-0 sm:px-7"
    >
      <div className="mb-6 flex items-start gap-3.5">
        <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-text">
          <Icon className="size-[18px]" aria-hidden />
          <span
            className="absolute -right-1.5 -top-1.5 grid size-[18px] place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground ring-2 ring-card"
            aria-hidden
          >
            {index}
          </span>
        </span>
        <div className="space-y-0.5">
          <h2 id={headingId} className="text-[15px] font-semibold text-foreground">
            {title}
          </h2>
          <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  )
}
