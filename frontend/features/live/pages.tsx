'use client'

import { useState } from 'react'
import Link from 'next/link'
import useSWR from 'swr'
import { Crosshair, Gauge, Layers, Search, Target, Timer } from 'lucide-react'
import { LevelDistributionChart } from '@/components/shared/charts/level-distribution-chart'
import { PredictionEvolutionChart } from '@/components/shared/charts/prediction-evolution-chart'
import { LevelBadge } from '@/components/shared/level-badge'
import { MetricCard } from '@/components/shared/metric-card'
import { PageHeader } from '@/components/shared/page-header'
import { SectionCard } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { fetchDashboardSummary } from '@/features/dashboard/services/dashboard.api'
import { formatDateTime, getInitials } from '@/lib/utils'

const API = process.env.NEXT_PUBLIC_PREDICT_URL ?? 'http://localhost:8000'
const LEVELS = ['high', 'medium', 'low'] as const // class_id : risque faible, moyen, élevé
const NAMES = ['Faible', 'Moyen', 'Élevé']
const KEYS = ['faible', 'moyen', 'eleve'] as const
const PAGE = 8

type Item = { id: number; created_at: string; reference: string; class_id: number; score: number }
type Metrics = {
  accuracy: number; precision_macro: number; recall_macro: number; f1_macro: number
  per_class: Record<(typeof KEYS)[number], { precision: number; recall: number; 'f1-score': number }>
  confusion_matrix: number[][]; n_test: number
}

async function get<T>(path: string): Promise<T> {
  const response = await fetch(API + path)
  if (!response.ok) throw new Error(`Erreur ${response.status}`)
  return response.json()
}
const pct = (v: number) => (v * 100).toFixed(1)
const options = { revalidateOnMount: true, refreshInterval: 15000 }

function State({ error }: { error: unknown }) {
  return <p role="status" className={error ? 'text-destructive' : 'text-muted-foreground'}>{error ? 'API injoignable. Vérifiez que uvicorn est lancé.' : 'Chargement…'}</p>
}

export function LiveHistory() {
  const { data, error } = useSWR('live:history', () => get<Item[]>('/predictions?limit=500'), options)
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState(-1)
  const [page, setPage] = useState(0)
  if (!data) return <State error={error} />
  const rows = data.filter((p) => (p.reference || `Profil ${p.id}`).toLowerCase().includes(search.toLowerCase()) && (level < 0 || p.class_id === level))
  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const current = Math.min(page, pages - 1)

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Historique" title="Prédictions enregistrées" description="Recherchez et filtrez les analyses les plus récentes (500 au maximum)." />
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden />
          <Input aria-label="Rechercher une référence" placeholder="Rechercher une référence" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0) }} className="h-10 rounded-xl pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['Tous', ...NAMES].map((name, i) => (
            <Button key={name} variant={level === i - 1 ? 'default' : 'outline'} aria-pressed={level === i - 1}
              onClick={() => { setLevel(i - 1); setPage(0) }} className="h-9 rounded-xl">{name}</Button>
          ))}
        </div>
      </div>
      <SectionCard title={`${rows.length} résultat(s)`} description="Du plus récent au plus ancien." bodyClassName="px-0 py-0 sm:px-0 sm:py-0">
        {rows.length === 0 ? <p className="p-6 text-sm text-muted-foreground">Aucune prédiction à afficher.</p> : (
          <ul>
            {rows.slice(current * PAGE, (current + 1) * PAGE).map((p) => {
              const name = p.reference || `Profil ${p.id}`
              return (
                <li key={p.id} className="flex items-center gap-3.5 border-b border-border px-5 py-3.5 last:border-0 hover:bg-muted/50">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-[11px] font-semibold text-primary-text">{getInitials(name)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{name}</p>
                    <p className="text-xs text-muted-foreground">{formatDateTime(p.created_at)}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{pct(p.score)} %</span>
                  <LevelBadge level={LEVELS[p.class_id]} size="sm" />
                </li>
              )
            })}
          </ul>
        )}
      </SectionCard>
      <div className="flex items-center justify-end gap-3 text-sm">
        <Button variant="outline" disabled={current === 0} onClick={() => setPage(current - 1)} className="rounded-xl">Précédent</Button>
        <span className="tabular-nums">{current + 1} / {pages}</span>
        <Button variant="outline" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="rounded-xl">Suivant</Button>
      </div>
    </div>
  )
}

export function LiveAnalytics() {
  const summary = useSWR('live:summary', fetchDashboardSummary, options)
  const metrics = useSWR('live:metrics', () => get<Metrics>('/model/metrics'), options)
  const stats = useSWR('live:stats', () => get<{ avg_prediction_ms: number | null }>('/stats'), options)
  if (!summary.data || !metrics.data || !stats.data) return <State error={summary.error || metrics.error || stats.error} />
  const m = metrics.data
  const s = summary.data

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Analyses" title="Performance et monitoring" description={`Métriques du modèle mesurées sur ${m.n_test} étudiants de test.`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Accuracy" value={pct(m.accuracy)} unit="%" icon={Target} tone="primary" />
        <MetricCard label="Precision (macro)" value={pct(m.precision_macro)} unit="%" icon={Crosshair} tone="neutral" />
        <MetricCard label="Recall (macro)" value={pct(m.recall_macro)} unit="%" icon={Gauge} tone="neutral" />
        <MetricCard label="F1-score (macro)" value={pct(m.f1_macro)} unit="%" icon={Target} tone="success" />
        <MetricCard label="Calcul moyen" value={stats.data.avg_prediction_ms == null ? 'Aucun' : `${stats.data.avg_prediction_ms} ms`} icon={Timer} tone="neutral" />
        <MetricCard label="Prédictions effectuées" value={String(s.totalPredictions)} icon={Layers} tone="primary" />
      </div>
      {s.totalPredictions === 0 ? (
        <p className="text-sm text-muted-foreground">Les graphiques apparaîtront après la première prédiction. <Link className="underline" href="/dashboard/predictions">Nouvelle prédiction</Link></p>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <SectionCard title="Évolution hebdomadaire" description="Nombre de prédictions sur 10 semaines.">
            <PredictionEvolutionChart data={s.evolution} showScore={false} />
          </SectionCard>
          <SectionCard title="Répartition des niveaux" description="Prédictions par niveau de risque.">
            <LevelDistributionChart data={s.levelDistribution} className="h-full" />
          </SectionCard>
        </div>
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        <SectionCard title="F1-score par classe" description="Équilibre entre précision et rappel.">
          <div className="space-y-4">
            {KEYS.map((k, i) => (
              <div key={k} className="text-sm">
                <div className="mb-1.5 flex justify-between"><LevelBadge level={LEVELS[i]} size="sm" /><span className="tabular-nums">{pct(m.per_class[k]['f1-score'])} %</span></div>
                <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${m.per_class[k]['f1-score'] * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Matrice de confusion" description="Lignes : réel. Colonnes : prédit.">
          <table className="w-full border-separate border-spacing-1 text-center text-sm">
            <thead><tr><th />{NAMES.map((n) => <th key={n} className="p-2 font-medium text-muted-foreground">{n}</th>)}</tr></thead>
            <tbody>{m.confusion_matrix.map((row, i) => (
              <tr key={NAMES[i]}><th className="p-2 text-left font-medium text-muted-foreground">{NAMES[i]}</th>
                {row.map((v, j) => <td key={j} className={`rounded-lg p-3 tabular-nums ${i === j ? 'bg-primary/15 font-semibold' : 'bg-muted/50'}`}>{v}</td>)}</tr>
            ))}</tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  )
}
