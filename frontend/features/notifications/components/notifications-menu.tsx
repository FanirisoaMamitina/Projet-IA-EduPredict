'use client'

import Link from 'next/link'
import { Bell, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Skeleton } from '@/components/ui/skeleton'
import { useNotifications } from '@/features/notifications/hooks/use-notifications'
import type { NotificationKind } from '@/features/notifications/types/notification.types'
import { cn, formatRelativeTime } from '@/lib/utils'

const KIND_STYLES: Record<NotificationKind, { icon: typeof Info; className: string }> = {
  info: { icon: Info, className: 'bg-primary/10 text-primary-text' },
  success: { icon: CircleCheck, className: 'bg-level-high/12 text-level-high' },
  warning: { icon: TriangleAlert, className: 'bg-level-low/12 text-level-low' },
}

export function NotificationsMenu() {
  const { notifications, isLoading, unreadCount, isUnread, markAllAsRead } = useNotifications()

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative size-9 rounded-xl text-muted-foreground hover:text-foreground"
            aria-label={
              unreadCount > 0
                ? `Notifications, ${unreadCount} non lue${unreadCount > 1 ? 's' : ''}`
                : 'Notifications'
            }
          />
        }
      >
        <Bell className="size-4.5" aria-hidden />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 grid size-2 place-items-center rounded-full bg-primary ring-2 ring-background" aria-hidden />
        )}
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={10} className="w-[min(92vw,380px)] gap-0 overflow-hidden p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Notifications</p>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? 's' : ''}` : 'Tout est à jour'}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" className="text-xs text-primary-text" onClick={markAllAsRead}>
              Tout marquer comme lu
            </Button>
          )}
        </div>

        <div className="scrollbar-slim max-h-[360px] overflow-y-auto">
          {isLoading &&
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex gap-3 border-b border-border px-4 py-3 last:border-0">
                <Skeleton className="size-9 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}

          {!isLoading &&
            notifications.map((notification) => {
              const { icon: Icon, className } = KIND_STYLES[notification.kind]
              const unread = isUnread(notification.id, notification.read)

              return (
                <article
                  key={notification.id}
                  className={cn(
                    'relative flex gap-3 border-b border-border px-4 py-3 last:border-0',
                    unread && 'bg-primary/[0.035]',
                  )}
                >
                  <span className={cn('mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl', className)}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                      <span className="truncate">{notification.title}</span>
                      {unread && <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-label="Non lue" />}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                      {notification.description}
                    </p>
                    <p className="pt-0.5 text-[11px] tabular-nums text-muted-foreground">
                      {formatRelativeTime(notification.createdAt)}
                    </p>
                  </div>
                </article>
              )
            })}
        </div>

        <div className="border-t border-border bg-muted/40 px-4 py-2.5">
          <Link
            href="/dashboard/history"
            className="text-xs font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            Consulter l&apos;historique des prédictions
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}
