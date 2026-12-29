'use client'

import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import {
  AREA_OPTIONS,
  EDUCATION_LEVEL_OPTIONS,
  GENDER_OPTIONS,
  SCHOOL_TYPE_OPTIONS,
  TRACK_OPTIONS,
  labelOf,
} from '@/lib/constants/prediction-options'
import { formatNumber } from '@/lib/utils'

interface SummaryRow {
  label: string
  value: string
}

interface SummaryGroup {
  title: string
  rows: SummaryRow[]
}

interface ResultSummaryProps {
  input: PredictionInput
}

export function ResultSummary({ input }: ResultSummaryProps) {
  const yesNo = (value: boolean) => (value ? 'Oui' : 'Non')
  const gradeAverage = (input.previousGrade + input.lastGrade) / 2

  const groups: SummaryGroup[] = [
    {
      title: 'Étudiant',
      rows: [
        { label: 'Nom', value: input.studentName },
        { label: 'Matricule', value: input.studentCode || 'Non renseigné' },
        { label: 'Âge', value: `${input.age} ans` },
        { label: 'Genre', value: labelOf(GENDER_OPTIONS, input.gender) },
        { label: 'Filière', value: labelOf(TRACK_OPTIONS, input.studyTrack) },
        { label: 'Établissement', value: labelOf(SCHOOL_TYPE_OPTIONS, input.schoolType) },
        { label: 'Milieu', value: labelOf(AREA_OPTIONS, input.area) },
      ],
    },
    {
      title: 'Scolarité',
      rows: [
        { label: 'Avant-dernier relevé', value: `${formatNumber(input.previousGrade, 2)} / 20` },
        { label: 'Dernier relevé', value: `${formatNumber(input.lastGrade, 2)} / 20` },
        { label: 'Moyenne retenue', value: `${formatNumber(gradeAverage, 1)} / 20` },
        { label: 'Échecs antérieurs', value: formatNumber(input.failures) },
        { label: 'Absences', value: formatNumber(input.absences) },
        { label: 'Soutien de l’établissement', value: yesNo(input.schoolSupport) },
      ],
    },
    {
      title: 'Habitudes d’étude',
      rows: [
        { label: 'Étude hebdomadaire', value: `${formatNumber(input.studyHoursWeekly)} h` },
        { label: 'Temps libre', value: `${input.freeTime} / 5` },
        { label: 'Sorties entre amis', value: `${input.goOut} / 5` },
        { label: 'Cours particuliers', value: yesNo(input.tutoring) },
        { label: 'Activité extrascolaire', value: yesNo(input.extracurricular) },
      ],
    },
    {
      title: 'Contexte et bien-être',
      rows: [
        { label: 'Études de la mère', value: labelOf(EDUCATION_LEVEL_OPTIONS, input.motherEducation) },
        { label: 'Études du père', value: labelOf(EDUCATION_LEVEL_OPTIONS, input.fatherEducation) },
        { label: 'État de santé', value: `${input.health} / 5` },
        { label: 'Relation familiale', value: `${input.familyRelation} / 5` },
        { label: 'Alcool (semaine / week-end)', value: `${input.weekdayAlcohol} / ${input.weekendAlcohol}` },
        { label: 'Projet d’études supérieures', value: yesNo(input.wantsHigherEducation) },
      ],
    },
  ]

  return (
    <section
      aria-labelledby="summary-heading"
      className="animate-rise rounded-2xl border border-border bg-card p-6 shadow-card"
      style={{ animationDelay: '140ms' }}
    >
      <header className="mb-5 space-y-1">
        <h2 id="summary-heading" className="text-[15px] font-semibold text-foreground">
          Informations analysées
        </h2>
        <p className="text-[13px] text-muted-foreground">
          Données transmises au modèle pour cette prédiction.
        </p>
      </header>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {group.title}
            </h3>
            <dl>
              {group.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 border-b border-dashed border-border/70 py-1.5 text-[13px] last:border-0"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-right font-medium tabular-nums text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
