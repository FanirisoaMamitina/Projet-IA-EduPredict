import type { Metadata } from 'next'
import { LiveAnalytics } from '@/features/live/pages'

export const metadata: Metadata = { title: 'Analyses' }

export default function Page() {
  return <LiveAnalytics />
}
