'use client'

import { TriangleAlert } from 'lucide-react'
import { FactorBars } from '@/components/shared/factor-bars'
import { LevelBadge } from '@/components/shared/level-badge'
import { ScoreGauge } from '@/components/shared/score-gauge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { usePredictionDetail } from '@/features/history/hooks/use-prediction-detail'
import { LEVEL_META, TRACK_OPTIONS, labelOf } from '@/lib/constants/prediction-options'
import { formatDateTime, formatNumber, formatPercent } from '@/lib/utils'

interface PredictionDetailSheetProps {
  predictionId: string | null
  onOpenChange: (open: boolean) => void
}

export function PredictionDetailSheet({ predictionId, onOpenChange }: PredictionDetailSheetProps) {
  const { record, isLoading, error } = usePredictionDetail(predictionId)
  const open = predictionId !== null

  const facts = record
    ? [
        {
          label: 'Moyenne des notes',
          value: `${formatNumber((record.input.previousGrade + record.input.lastGrade) / 2, 1)} / 20`,
        },
        { label: 'Absences', value: `${record.input.absences}` },
        { label: 'Échecs antérieurs', value: `${record.input.failures}` },
        { label: 'Étude hebdomadaire', value: `${record.input.studyHoursWeekly} h` },
        { label: 'Filière', value: labelOf(TRACK_OPTIONS, record.input.studyTrack) },
        { label: 'Âge', value: `${record.input.age} ans` },
        {
          label: 'Soutien actif',
          value: record.input.tutoring || record.input.schoolSupport ? 'Oui' : 'Non',
        },
        { label: 'Projet supérieur', value: record.input.wantsHigherEducation ? 'Oui' : 'Non' },
      ]
    : []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="scrollbar-slim w-full gap-0 overflow-y-auto p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4 pr-12">
          <SheetTitle className="text-base font-semibold text-foreground">
            {record ? record.input.studentName : 'Détail de la prédiction'}
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            {record
              ? `${record.input.studentCode || 'Sans matricule'} · ${formatDateTime(record.createdAt)}`
              : 'Chargement des informations de la prédiction…'}
          </SheetDescription>
        </SheetHeader>

        {isLoading && (
          <div className="space-y-5 p-5" role="status" aria-live="polite">
            <span className="sr-only">Chargement du détail…</span>
            <div className="flex items-center gap-4">
              <Skeleton className="size-28 rounded-full" />
              <div className="flex-1 space-y-2.5">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            className="m-5 flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/8 px-4 py-3 text-[13px] text-destructive"
          >
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p>{error.message}</p>
          </div>
        )}

        {!isLoading && record && (
          <div className="space-y-6 p-5">
            <section className="rounded-2xl border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-4">
                <ScoreGauge score={record.score} level={record.level} size="sm" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <LevelBadge level={record.level} size="sm" />
                  <p className="text-[15px] font-semibold leading-snug text-foreground">
                    {LEVEL_META[record.level].label}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                    Note prédite : <span className="font-medium text-foreground">{formatNumber(record.predictedGrade, 1)} / 20</span>
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Confiance : <span className="font-medium text-foreground">{formatPercent(record.confidence)}</span>
                  </p>
                </div>
              </div>
            </section>

            <section aria-labelledby="sheet-factors-heading" className="space-y-3">
              <h3 id="sheet-factors-heading" className="text-[13px] font-semibold text-foreground">
                Facteurs déterminants
              </h3>
              <FactorBars factors={record.factors} maxVisible={5} />
            </section>

            <section aria-labelledby="sheet-facts-heading" className="space-y-3">
              <h3 id="sheet-facts-heading" className="text-[13px] font-semibold text-foreground">
                Informations clés
              </h3>
              <dl className="grid grid-cols-2 gap-2.5">
                {facts.map((fact) => (
                  <div key={fact.label} className="rounded-xl border border-border bg-card p-3">
                    <dt className="text-[11px] text-muted-foreground">{fact.label}</dt>
                    <dd className="mt-0.5 text-[13px] font-medium tabular-nums text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Modèle {record.modelVersion} · estimation produite le {formatDateTime(record.createdAt)}.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
