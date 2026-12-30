'use client'

import { useState, type FormEvent } from 'react'
import { GraduationCap, Lightbulb, UserRound } from 'lucide-react'
import { LevelBadge } from '@/components/shared/level-badge'
import { ScoreGauge } from '@/components/shared/score-gauge'
import { LEVEL_META } from '@/lib/constants/prediction-options'
import { PageHeader } from '@/components/shared/page-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormSection } from '@/features/predictions/components/form-section'

const API = process.env.NEXT_PUBLIC_PREDICT_URL ?? 'http://localhost:8000'

type Result = {
  class_id: number
  prediction: string
  probabilities: Record<'faible' | 'moyen' | 'eleve', number>
  factors: { feature: string; value: string | number; effect: number }[]
  suggestions: string[]
}
type Field = { name: string; label: string; range?: [number, number]; options?: [string, string][] }

const numbered = (labels: string[], start: number): [string, string][] => labels.map((l, i) => [String(i + start), l])
const EDUCATION = numbered(['Aucune', 'Primaire (4 ans)', 'Collège (5e à 9e année)', 'Secondaire', 'Supérieur'], 0)
const YES_NO: [string, string][] = [['yes', 'Oui'], ['no', 'Non']]

const ACADEMIC: Field[] = [
  { name: 'age', label: 'Âge', range: [15, 22] },
  { name: 'G1', label: 'Note de 1re période (sur 20)', range: [0, 20] },
  { name: 'absences', label: 'Nombre d’absences', range: [0, 93] },
  { name: 'failures', label: 'Échecs antérieurs', range: [0, 3] },
  { name: 'studytime', label: 'Étude par semaine', options: numbered(['Moins de 2 h', '2 à 5 h', '5 à 10 h', 'Plus de 10 h'], 1) },
  { name: 'schoolsup', label: 'Soutien scolaire', options: YES_NO },
]
const PERSONAL: Field[] = [
  { name: 'health', label: 'Santé', options: numbered(['Très mauvaise', 'Mauvaise', 'Moyenne', 'Bonne', 'Très bonne'], 1) },
  { name: 'famsup', label: 'Soutien familial', options: YES_NO },
  { name: 'Medu', label: 'Études de la mère', options: EDUCATION },
  { name: 'Fedu', label: 'Études du père', options: EDUCATION },
  { name: 'internet', label: 'Internet à la maison', options: YES_NO },
  { name: 'activities', label: 'Activités extrascolaires', options: YES_NO },
]
const LABELS = Object.fromEntries([...ACADEMIC, ...PERSONAL].map((f) => [f.name, f.label]))
const RISKS = [
  { key: 'faible', label: 'Faible', bar: 'bg-level-high' },
  { key: 'moyen', label: 'Moyen', bar: 'bg-level-medium' },
  { key: 'eleve', label: 'Élevé', bar: 'bg-level-low' },
] as const

function Fields({ fields }: { fields: Field[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className="space-y-1.5 text-[13px] font-medium">
          <span>{f.label}</span>
          {f.range ? (
            <Input name={f.name} type="number" required min={f.range[0]} max={f.range[1]} className="h-10 rounded-xl" />
          ) : (
            <select name={f.name} required defaultValue="" className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm">
              <option value="" disabled>Choisir</option>
              {f.options!.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          )}
        </label>
      ))}
    </div>
  )
}

export function LivePredictionPage() {
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body: Record<string, string | number> = {}
    new FormData(event.currentTarget).forEach((v, k) => {
      const text = String(v)
      body[k] = k === 'reference' || text === 'yes' || text === 'no' ? text : Number(text)
    })
    setPending(true)
    setError('')
    setResult(null)
    try {
      const response = await fetch(`${API}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!response.ok) throw new Error(`L’API a refusé la demande (erreur ${response.status}). Vérifiez les champs.`)
      setResult(await response.json())
    } catch (e) {
      setError(e instanceof TypeError ? 'API injoignable. Vérifiez que uvicorn est lancé.' : (e as Error).message)
    } finally {
      setPending(false)
    }
  }

  if (result) {
    const level = (['high', 'medium', 'low'] as const)[result.class_id]
    const meta = LEVEL_META[level]
    const score = Math.max(...Object.values(result.probabilities)) * 100
    const card = 'animate-rise rounded-2xl border border-border bg-card p-6 shadow-card'
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Résultat de l’analyse" title={result.prediction} description="Estimation d’aide à la décision."
          actions={<Button onClick={() => setResult(null)} className="h-10 rounded-xl px-4">Nouvelle prédiction</Button>} />
        <div className="grid gap-5 lg:grid-cols-2">
          <section className={`${card} flex flex-col items-center gap-6 sm:flex-row`} style={{ borderTop: `4px solid ${meta.color}` }}>
            <ScoreGauge score={score} level={level} caption="score du modèle" />
            <div className="space-y-2"><LevelBadge level={level} /><h2 className="text-2xl font-semibold">{meta.label}</h2><p className="text-sm text-muted-foreground">{meta.description}</p></div>
          </section>
          <section className={`${card} space-y-4`}>
            <h2 className="font-semibold">Scores par niveau</h2>
            {RISKS.map((r) => (
              <div key={r.key} className="text-sm">
                <div className="mb-1 flex justify-between"><span>{r.label}</span><span className="tabular-nums">{(result.probabilities[r.key] * 100).toFixed(1)} %</span></div>
                <div className="h-2 rounded-full bg-muted"><div className={`h-2 rounded-full ${r.bar}`} style={{ width: `${result.probabilities[r.key] * 100}%` }} /></div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">Scores non calibrés, à ne pas lire comme des probabilités réelles.</p>
          </section>
          <section className={`${card} space-y-3`}>
            <h2 className="font-semibold">Facteurs associés (pas des causes)</h2>
            {result.factors.map((f) => (
              <div key={f.feature} className="rounded-xl border border-border bg-muted/30 p-3 text-sm">
                <p className="font-medium">{LABELS[f.feature]} : {f.value === 'yes' ? 'Oui' : f.value === 'no' ? 'Non' : f.value}</p>
                <p className="text-muted-foreground">{f.effect > 0 ? 'Augmente' : 'Diminue'} le score de ce niveau de {Math.abs(f.effect * 100).toFixed(1)} points.</p>
              </div>
            ))}
          </section>
          <section className={`${card} space-y-3`}>
            <h2 className="font-semibold">Pistes d’accompagnement</h2>
            {result.suggestions.map((t) => <p key={t} className="flex gap-3 rounded-xl border border-border bg-muted/30 p-4 text-sm"><Lightbulb className="size-4 shrink-0" aria-hidden />{t}</p>)}
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Évaluer le risque d’échec d’un étudiant" description="Prédiction faite après la première période, à partir de 12 informations." />
      <div>
        <form onSubmit={submit} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <FormSection index={1} icon={GraduationCap} title="Scolarité" description="Résultats et assiduité.">
            <label className="mb-4 block space-y-1.5 text-[13px] font-medium">
              <span>Référence anonymisée (jamais un nom)</span>
              <Input name="reference" maxLength={30} placeholder="E001" className="h-10 rounded-xl" />
            </label>
            <Fields fields={ACADEMIC} />
          </FormSection>
          <FormSection index={2} icon={UserRound} title="Environnement" description="Contexte familial et personnel.">
            <Fields fields={PERSONAL} />
          </FormSection>
          <div className="px-5 py-5 sm:px-7">
            {error && <p role="alert" className="mb-3 text-sm font-medium text-destructive">{error}</p>}
            <Button type="submit" size="lg" disabled={pending}>{pending ? 'Analyse…' : 'Lancer la prédiction'}</Button>
          </div>
        </form>

      </div>
    </div>
  )
}
