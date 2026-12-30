import type { AppNotification } from '@/features/notifications/types/notification.types'

const API = process.env.NEXT_PUBLIC_PREDICT_URL ?? 'http://localhost:8000'

/** Une alerte par prédiction récente à risque élevé. */
export async function fetchNotifications(): Promise<AppNotification[]> {
  const response = await fetch(`${API}/predictions?limit=50`)
  if (!response.ok) throw new Error(`Erreur ${response.status}`)
  const items: { id: number; created_at: string; reference: string; class_id: number }[] = await response.json()
  return items.filter((p) => p.class_id === 2).slice(0, 5).map((p) => ({
    id: String(p.id),
    title: 'Profil à risque élevé',
    description: `Référence ${p.reference || `#${p.id}`} : un accompagnement est conseillé.`,
    createdAt: p.created_at,
    kind: 'warning',
    read: false,
  }))
}
