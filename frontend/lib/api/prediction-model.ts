import type { PerformanceLevel } from '@/lib/types/domain.types'
import type {
  EducationLevelKey,
  PredictionFactor,
  PredictionInput,
  PredictionModelOutput,
} from '@/lib/types/prediction.types'
import { clamp } from '@/lib/utils'

/**
 * Modèle de démonstration exécuté côté client tant que l'API FastAPI
 * n'est pas branchée (NEXT_PUBLIC_API_URL absent). Il reproduit un
 * comportement de scoring pondéré inspiré du dataset Student Performance.
 */

const EDUCATION_SCORE: Record<EducationLevelKey, number> = {
  none: 0,
  primary: 1,
  middle: 2,
  high: 3,
  higher: 4,
}

const MODEL_VERSION = 'demo-weighted-v1'

function round(value: number, digits = 1) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function directionOf(impact: number): PredictionFactor['direction'] {
  if (impact > 0.75) return 'positive'
  if (impact < -0.75) return 'negative'
  return 'neutral'
}

function hashInput(input: PredictionInput) {
  const raw = JSON.stringify(input)
  let hash = 2166136261
  for (let index = 0; index < raw.length; index += 1) {
    hash ^= raw.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

export function levelFromScore(score: number): PerformanceLevel {
  if (score >= 70) return 'high'
  if (score >= 45) return 'medium'
  return 'low'
}

export function scorePrediction(input: PredictionInput): PredictionModelOutput {
  const gradeAverage = (input.previousGrade + input.lastGrade) / 2
  const parentEducation =
    (EDUCATION_SCORE[input.motherEducation] + EDUCATION_SCORE[input.fatherEducation]) / 2
  const alcoholLoad = input.weekdayAlcohol * 0.8 + input.weekendAlcohol * 1.1

  const factors: PredictionFactor[] = [
    {
      key: 'grades',
      label: 'Notes précédentes',
      detail: `Moyenne de ${round(gradeAverage)}/20 sur les deux derniers relevés`,
      impact: (gradeAverage - 10) * 3,
      direction: 'neutral',
    },
    {
      key: 'failures',
      label: 'Échecs antérieurs',
      detail:
        input.failures === 0
          ? 'Aucun échec enregistré'
          : `${input.failures} échec${input.failures > 1 ? 's' : ''} antérieur${input.failures > 1 ? 's' : ''}`,
      impact: -input.failures * 6,
      direction: 'neutral',
    },
    {
      key: 'absences',
      label: 'Assiduité',
      detail: `${input.absences} absence${input.absences > 1 ? 's' : ''} sur l'année`,
      impact: -Math.min(Math.max(input.absences - 4, 0) * 0.55, 18),
      direction: 'neutral',
    },
    {
      key: 'studyHours',
      label: "Temps d'étude",
      detail: `${input.studyHoursWeekly} h d'étude personnelle par semaine`,
      impact: clamp((input.studyHoursWeekly - 8) * 0.85, -7, 14),
      direction: 'neutral',
    },
    {
      key: 'support',
      label: 'Soutien pédagogique',
      detail: [input.tutoring ? 'Cours particuliers' : null, input.schoolSupport ? 'soutien scolaire' : null]
        .filter(Boolean)
        .join(' et ') || 'Aucun soutien déclaré',
      impact: (input.tutoring ? 3 : -1) + (input.schoolSupport ? 2.5 : 0),
      direction: 'neutral',
    },
    {
      key: 'familyBackground',
      label: 'Environnement familial',
      detail: `Niveau d'études des parents : ${round(parentEducation, 0)}/4`,
      impact: (parentEducation - 2) * 2.2,
      direction: 'neutral',
    },
    {
      key: 'goOut',
      label: 'Sorties entre amis',
      detail: `Fréquence déclarée : ${input.goOut}/5`,
      impact: -(input.goOut - 2.5) * 2.6,
      direction: 'neutral',
    },
    {
      key: 'alcohol',
      label: 'Consommation d’alcool',
      detail: `Semaine ${input.weekdayAlcohol}/5 · week-end ${input.weekendAlcohol}/5`,
      impact: -alcoholLoad,
      direction: 'neutral',
    },
    {
      key: 'health',
      label: 'État de santé',
      detail: `Auto-évaluation : ${input.health}/5`,
      impact: (input.health - 3) * 1.8,
      direction: 'neutral',
    },
    {
      key: 'familyRelation',
      label: 'Relation familiale',
      detail: `Qualité perçue : ${input.familyRelation}/5`,
      impact: (input.familyRelation - 3) * 2.2,
      direction: 'neutral',
    },
    {
      key: 'freeTime',
      label: 'Temps libre',
      detail: `Temps libre après les cours : ${input.freeTime}/5`,
      impact: -(input.freeTime - 3) * 1.6,
      direction: 'neutral',
    },
    {
      key: 'ambition',
      label: 'Projet d’études supérieures',
      detail: input.wantsHigherEducation ? 'Souhaite poursuivre ses études' : 'Aucun projet déclaré',
      impact: input.wantsHigherEducation ? 5 : -4,
      direction: 'neutral',
    },
    {
      key: 'extracurricular',
      label: 'Activités extrascolaires',
      detail: input.extracurricular ? 'Pratique une activité régulière' : 'Aucune activité déclarée',
      impact: input.extracurricular ? 2 : -0.5,
      direction: 'neutral',
    },
  ].map((factor) => ({
    ...factor,
    impact: round(factor.impact),
    direction: directionOf(factor.impact),
  }))

  const rawScore = 52 + factors.reduce((total, factor) => total + factor.impact, 0)
  const score = round(clamp(rawScore, 4, 98), 1)
  const level = levelFromScore(score)

  const hash = hashInput(input)
  const borderline = level !== 'high' && Math.abs(score - 70) < 4
  const borderlineLow = level !== 'low' && Math.abs(score - 45) < 4
  const confidence = round(clamp(0.84 + (hash % 130) / 1000 - (borderline || borderlineLow ? 0.06 : 0), 0.7, 0.98), 2)

  const sortedFactors = [...factors].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))

  return {
    level,
    score,
    predictedGrade: round(score * 0.2, 1),
    confidence,
    factors: sortedFactors,
  }
}

export { MODEL_VERSION }
