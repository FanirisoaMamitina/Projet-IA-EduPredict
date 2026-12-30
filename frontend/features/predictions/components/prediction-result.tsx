'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { ArrowRight, History, RotateCcw } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Button } from '@/components/ui/button'
import { FactorBars } from '@/components/shared/factor-bars'
import { LevelBadge } from '@/components/shared/level-badge'
import { PageHeader } from '@/components/shared/page-header'
import { ScoreGauge } from '@/components/shared/score-gauge'
import { ResultRecommendations } from '@/features/predictions/components/result-recommendations'
import { ResultSummary } from '@/features/predictions/components/result-summary'
import { buildRecommendations } from '@/features/predictions/services/recommendations'
import type { PredictionRecord } from '@/features/predictions/types/prediction.types'
import { LEVEL_META } from '@/lib/constants/prediction-options'
import { cn, formatDateTime, formatNumber, formatPercent } from '@/lib/utils'

interface PredictionResultProps {
  record: PredictionRecord
  onReset: () => void
}

export function PredictionResult({ record, onReset }: PredictionResultProps) {
  const meta = LEVEL_META[record.level]
  const recommendations = useMemo(() => buildRecommendations(record.input), [record.input])
  const isElevated = record.confidence >= 0.85

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Résultat de l’analyse"
        title={record.input.studentName}
        description={`Prédiction générée le ${formatDateTime(record.createdAt)} · modèle ${record.modelVersion}`}
        actions={
          <>
            <Button variant="outline" onClick={onReset} className="h-10 rounded-xl px-4">
              <RotateCcw className="size-4" aria-hidden />
              Nouvelle prédiction
            </Button>
            <Link href="/dashboard/history" className={buttonVariants({ className: 'h-10 rounded-xl px-4' })}>
              <History className="size-4" aria-hidden />
              Voir l’historique
            </Link>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <section
          aria-labelledby="result-level-heading"
          className="animate-rise relative flex flex-col justify-center overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7"
        >
          <span
            className="absolute inset-x-0 top-0 h-1"
            style={{ backgroundColor: meta.color }}
            aria-hidden
          />

          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-7">
            <ScoreGauge score={record.score} level={record.level} />

            <div className="flex-1 space-y-5 text-center sm:text-left">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <LevelBadge level={record.level} />
                  <span className="text-xs text-muted-foreground">Niveau estimé</span>
                </div>
                <h2
                  id="result-level-heading"
                  className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground text-balance"
                >
                  {meta.label}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {meta.description}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    Note prédite
                  </dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums text-foreground">
                    {formatNumber(record.predictedGrade, 1)}
                    <span className="ml-1 text-xs font-medium text-muted-foreground">/ 20</span>
                  </dd>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    Confiance
                  </dt>
                  <dd className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-xl font-semibold tracking-tight tabular-nums text-foreground">
                      {formatPercent(record.confidence)}
                    </span>
                    <span
                      className={cn(
                        'text-[11px] font-medium',
                        isElevated ? 'text-level-high' : 'text-muted-foreground',
                      )}
                    >
                      {isElevated ? 'Élevée' : 'Modérée'}
                    </span>
                  </dd>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${record.confidence * 100}%`, backgroundColor: meta.color }}
                    />
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="factors-heading"
          className="animate-rise rounded-2xl border border-border bg-card p-6 shadow-card"
          style={{ animationDelay: '80ms' }}
        >
          <header className="mb-5 space-y-1">
            <h2 id="factors-heading" className="text-[15px] font-semibold text-foreground">
              Facteurs déterminants
            </h2>
            <p className="text-[13px] text-muted-foreground">
              Contribution estimée de chaque variable au score final.
            </p>
          </header>
          <FactorBars factors={record.factors} />
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ResultSummary input={record.input} />
        <ResultRecommendations recommendations={recommendations} />
      </div>

      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-border bg-muted/30 p-5 sm:flex-row sm:items-center">
        <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
          Cette estimation est un outil d’aide à la décision : elle ne remplace pas l’évaluation des
          enseignants.
        </p>
        <Button onClick={onReset} className="h-10 shrink-0 rounded-xl px-4">
          Analyser un autre étudiant
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  )
}
