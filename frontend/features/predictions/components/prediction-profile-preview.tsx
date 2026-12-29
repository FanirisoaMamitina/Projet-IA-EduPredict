'use client'

import type { LucideIcon } from 'lucide-react'
import { CalendarDays, Clock, ClipboardList, ShieldCheck } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import { formatNumber } from '@/lib/utils'

interface PredictionProfilePreviewProps {
  form: UseFormReturn<PredictionInput>
}

interface PreviewRow {
  icon: LucideIcon
  label: string
  value: string
}

export function PredictionProfilePreview({ form }: PredictionProfilePreviewProps) {
  const values = form.watch()

  const numericGrades = [values.previousGrade, values.lastGrade].filter(
    (grade) => typeof grade === 'number' && Number.isFinite(grade),
  )
  const averageGrade =
    numericGrades.length > 0
      ? numericGrades.reduce((total, grade) => total + grade, 0) / numericGrades.length
      : 0

  const rows: PreviewRow[] = [
    {
      icon: ClipboardList,
      label: 'Moyenne des notes',
      value: `${formatNumber(averageGrade, 1)} / 20`,
    },
    {
      icon: CalendarDays,
      label: 'Absences déclarées',
      value: formatNumber(Number.isFinite(values.absences) ? values.absences : 0),
    },
    {
      icon: Clock,
      label: 'Étude hebdomadaire',
      value: `${formatNumber(Number.isFinite(values.studyHoursWeekly) ? values.studyHoursWeekly : 0)} h`,
    },
    {
      icon: ShieldCheck,
      label: 'Dispositif de soutien',
      value: values.tutoring || values.schoolSupport ? 'Actif' : 'Aucun',
    },
  ]

  return (
    <Card className="animate-rise gap-4 rounded-2xl border border-border py-5 ring-0 shadow-card">
      <CardHeader className="px-5">
        <CardTitle className="text-[15px] font-semibold text-foreground">Aperçu du profil</CardTitle>
        <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
          Ces indicateurs se mettent à jour au fil de la saisie.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5">
        <dl className="space-y-3.5">
          {rows.map((row) => {
            const Icon = row.icon
            return (
              <div key={row.label} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-text">
                  <Icon className="size-4" aria-hidden />
                </span>
                <dt className="flex-1 text-[13px] text-muted-foreground">{row.label}</dt>
                <dd className="text-[13px] font-semibold tabular-nums text-foreground">{row.value}</dd>
              </div>
            )
          })}
        </dl>
      </CardContent>
    </Card>
  )
}
