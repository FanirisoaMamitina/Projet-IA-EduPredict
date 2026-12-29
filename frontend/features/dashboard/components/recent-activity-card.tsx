'use client'

import Link from 'next/link'
import { ArrowUpRight, Inbox, Sparkles } from 'lucide-react'
import { EmptyState } from '@/components/shared/empty-state'
import { LevelBadge } from '@/components/shared/level-badge'
import { SectionCard } from '@/components/shared/section-card'
import { buttonVariants } from '@/components/ui/button'
import type { RecentActivityItem } from '@/features/dashboard/types/dashboard.types'
import { formatNumber, formatRelativeTime, getInitials } from '@/lib/utils'

interface RecentActivityCardProps {
  items: RecentActivityItem[]
}

export function RecentActivityCard({ items }: RecentActivityCardProps) {
  return (
    <SectionCard
      title="Activité récente"
      description="Les dernières prédictions enregistrées par le modèle."
      style={{ animationDelay: '240ms' }}
      bodyClassName="px-0 py-2 sm:px-0 sm:py-2"
      action={
        <Link
          href="/dashboard/history"
          className={buttonVariants({
            variant: 'ghost',
            size: 'sm',
            className: 'rounded-lg text-xs text-primary-text',
          })}
        >
          Tout voir
          <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      }
    >
      {items.length === 0 ? (
        <div className="px-5 pb-4 sm:px-6">
          <EmptyState
            icon={Inbox}
            title="Aucune prédiction pour le moment"
            description="L’activité récente affichera ici les analyses enregistrées par le modèle."
            className="border-0 bg-transparent py-8 shadow-none"
            action={
              <Link
                href="/dashboard/predictions"
                className={buttonVariants({ size: 'sm', className: 'h-9 rounded-lg px-3 text-xs' })}
              >
                <Sparkles className="size-3.5" aria-hidden />
                Nouvelle prédiction
              </Link>
            }
          />
        </div>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} className="border-b border-border last:border-0">
              <Link
                href="/dashboard/history"
                className="flex items-center gap-3.5 px-5 py-3.5 outline-none transition-colors duration-200 ease-out hover:bg-muted/50 focus-visible:bg-muted/60 sm:px-6"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-[11px] font-semibold text-primary-text">
                  {getInitials(item.studentName)}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium text-foreground">
                    {item.studentName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.studentCode || 'Sans matricule'} · {formatRelativeTime(item.createdAt)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden font-mono text-xs font-medium text-muted-foreground sm:inline">
                    {formatNumber(item.score, 1)}
                  </span>
                  <LevelBadge level={item.level} size="sm" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  )
}
