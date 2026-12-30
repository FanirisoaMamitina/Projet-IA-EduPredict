'use client'

import { useCallback, useMemo, useState } from 'react'
import useSWR from 'swr'
import { fetchNotifications } from '@/features/notifications/services/notifications.api'

const NOTIFICATIONS_KEY = 'notifications'

export function useNotifications() {
  const { data, error, isLoading } = useSWR(NOTIFICATIONS_KEY, fetchNotifications)
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set())

  const notifications = useMemo(() => data ?? [], [data])

  const isUnread = useCallback(
    (notificationId: string, read: boolean) => !read && !readIds.has(notificationId),
    [readIds],
  )

  const unreadCount = useMemo(
    () => notifications.filter((notification) => isUnread(notification.id, notification.read)).length,
    [notifications, isUnread],
  )

  const markAllAsRead = useCallback(() => {
    setReadIds(new Set(notifications.map((notification) => notification.id)))
  }, [notifications])

  return {
    notifications,
    isLoading,
    error: error as Error | undefined,
    unreadCount,
    isUnread,
    markAllAsRead,
  }
}
