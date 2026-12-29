import Link from 'next/link'
import { GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  href?: string
  withText?: boolean
  className?: string
  textClassName?: string
}

export function Logo({ href = '/dashboard', withText = true, className, textClassName }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="EduPredict — accueil"
      className={cn('group inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50', className)}
    >
      <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_6px_18px_-8px_var(--primary)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
        <GraduationCap className="size-5" strokeWidth={2.2} aria-hidden />
        <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-chart-4 ring-2 ring-sidebar" aria-hidden />
      </span>
      {withText && (
        <span className={cn('flex flex-col leading-none', textClassName)}>
          <span className="text-[17px] font-semibold tracking-tight">EduPredict</span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            Analytics académique
          </span>
        </span>
      )}
    </Link>
  )
}
