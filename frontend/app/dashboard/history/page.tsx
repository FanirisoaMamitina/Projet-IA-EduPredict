import type { Metadata } from 'next'
import { LiveHistory } from '@/features/live/pages'

export const metadata: Metadata = { title: 'Historique' }

export default function HistoryPage() {
  return <LiveHistory />
}
