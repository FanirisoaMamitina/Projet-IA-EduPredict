import type { DashboardSummary, EvolutionPoint } from '@/features/dashboard/types/dashboard.types'

const API = process.env.NEXT_PUBLIC_PREDICT_URL ?? 'http://localhost:8000'
const LEVELS = ['high', 'medium', 'low'] as const // class_id : risque faible, moyen, élevé
const WEEK = 7 * 24 * 3600 * 1000

type Item = { id: number; created_at: string; reference: string; class_id: number; score: number }

async function get<T>(path: string): Promise<T> {
  const response = await fetch(API + path)
  if (!response.ok) throw new Error(`Erreur ${response.status}`)
  return response.json()
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const [stats, items] = await Promise.all([
    get<{ total: number; faible: number; moyen: number; eleve: number }>('/stats'),
    get<Item[]>('/predictions?limit=500'),
  ])
  const now = Date.now()
  const evolution: EvolutionPoint[] = Array.from({ length: 10 }, (_, i) => {
    const end = now - (9 - i) * WEEK
    const predictions = items.filter((p) => {
      const t = Date.parse(p.created_at)
      return t > end - WEEK && t <= end + 1000
    }).length
    const label = new Date(end).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })
    return { label, predictions, averageScore: 0 }
  })
  return {
    totalPredictions: stats.total,
    totalStudents: new Set(items.map((p) => p.reference || p.id)).size,
    averageScore: 0,
    highLevelRate: stats.total ? stats.faible / stats.total : 0,
    confidenceAverage: 0,
    predictionsThisWeek: evolution[9].predictions,
    predictionsLastWeek: evolution[8].predictions,
    levelDistribution: [
      { level: 'high', count: stats.faible },
      { level: 'medium', count: stats.moyen },
      { level: 'low', count: stats.eleve },
    ],
    evolution,
    recentActivity: items.slice(0, 6).map((p) => ({
      id: String(p.id),
      studentName: p.reference || `Profil ${p.id}`,
      studentCode: `Prédiction ${p.id}`,
      level: LEVELS[p.class_id],
      score: p.score * 100,
      createdAt: p.created_at,
    })),
  }
}
