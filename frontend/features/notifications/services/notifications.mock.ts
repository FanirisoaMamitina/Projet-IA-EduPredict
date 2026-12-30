import { listRecords } from '@/lib/api/mock-store'
import { LEVEL_META } from '@/lib/constants/prediction-options'
import type { AppNotification, NotificationKind } from '@/features/notifications/types/notification.types'

const KIND_BY_LEVEL: Record<'low' | 'medium' | 'high', NotificationKind> = {
  low: 'warning',
  medium: 'info',
  high: 'success',
}

export function getNotificationsMock(): AppNotification[] {
  const records = listRecords().slice(0, 5)

  const predictionNotifications: AppNotification[] = records.map((record, index) => ({
    id: `notif-${record.id}`,
    title:
      record.level === 'low'
        ? 'Étudiant à accompagner'
        : record.level === 'high'
          ? 'Prédiction encourageante'
          : 'Nouvelle prédiction enregistrée',
    description: `${record.input.studentName} — ${LEVEL_META[record.level].label.toLowerCase()} (${record.score}/100)`,
    createdAt: record.createdAt,
    kind: KIND_BY_LEVEL[record.level],
    read: index >= 2,
  }))

  const latest = records[0]?.createdAt ?? new Date().toISOString()

  return [
    ...predictionNotifications,
    {
      id: 'notif-model-sync',
      title: 'Modèle de prédiction synchronisé',
      description:
        'Le modèle de démonstration est opérationnel. Renseignez NEXT_PUBLIC_API_URL pour brancher le backend FastAPI.',
      createdAt: latest,
      kind: 'info',
      read: true,
    },
  ]
}
