import type { Metadata } from 'next'
import { LivePredictionPage } from '@/features/predictions/live/live-prediction-page'

export const metadata: Metadata = {
  title: 'Nouvelle prédiction',
  description: 'Estimez le niveau de performance académique d’un étudiant.',
}

export default function Page() {
  return <LivePredictionPage />
}
