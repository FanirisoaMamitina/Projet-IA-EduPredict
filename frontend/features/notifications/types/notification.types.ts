export type NotificationKind = 'info' | 'success' | 'warning'

export interface AppNotification {
  id: string
  title: string
  description: string
  createdAt: string
  kind: NotificationKind
  read: boolean
}
