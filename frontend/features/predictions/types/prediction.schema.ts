import { z } from 'zod'
import type { PredictionInput } from '@/lib/types/prediction.types'
import { EDUCATION_LEVEL_OPTIONS } from '@/lib/constants/prediction-options'

const educationValues = EDUCATION_LEVEL_OPTIONS.map((option) => option.value) as [
  'none',
  'primary',
  'middle',
  'high',
  'higher',
]

const gradeField = (label: string) =>
  z
    .number({ error: `${label} doit être un nombre.` })
    .min(0, `${label} doit être compris entre 0 et 20.`)
    .max(20, `${label} doit être compris entre 0 et 20.`)

const ratingField = (label: string) =>
  z
    .number({ error: `${label} est requis.` })
    .int(`${label} est invalide.`)
    .min(1, `${label} est requis.`)
    .max(5, `${label} est invalide.`)

const alcoholField = (label: string) =>
  z
    .number({ error: `${label} est requis.` })
    .int(`${label} est invalide.`)
    .min(0, `${label} est invalide.`)
    .max(5, `${label} est invalide.`)

export const predictionSchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(3, 'Indiquez le nom complet de l’étudiant (3 caractères minimum).')
    .max(60, 'Le nom ne peut pas dépasser 60 caractères.'),
  studentCode: z.string().trim().max(24, 'Le matricule ne peut pas dépasser 24 caractères.'),

  age: z
    .number({ error: 'L’âge doit être un nombre.' })
    .int('L’âge doit être un nombre entier.')
    .min(12, 'L’âge doit être compris entre 12 et 25 ans.')
    .max(25, 'L’âge doit être compris entre 12 et 25 ans.'),
  gender: z.enum(['female', 'male'], { error: 'Sélectionnez un genre.' }),
  studyTrack: z.enum(['science', 'economics', 'literature', 'technology'], {
    error: 'Sélectionnez une filière.',
  }),
  schoolType: z.enum(['public', 'private'], { error: 'Sélectionnez un type d’établissement.' }),
  area: z.enum(['urban', 'rural'], { error: 'Sélectionnez un milieu.' }),

  previousGrade: gradeField('La note précédente'),
  lastGrade: gradeField('La dernière note'),
  failures: z
    .number({ error: 'Le nombre d’échecs doit être un nombre.' })
    .int('Le nombre d’échecs doit être un entier.')
    .min(0, 'Le nombre d’échecs ne peut pas être négatif.')
    .max(4, 'Le nombre d’échecs ne peut pas dépasser 4.'),
  absences: z
    .number({ error: 'Le nombre d’absences doit être un nombre.' })
    .int('Le nombre d’absences doit être un entier.')
    .min(0, 'Le nombre d’absences ne peut pas être négatif.')
    .max(93, 'Le nombre d’absences ne peut pas dépasser 93.'),
  schoolSupport: z.boolean(),

  studyHoursWeekly: z
    .number({ error: 'Le temps d’étude doit être un nombre.' })
    .min(0, 'Le temps d’étude ne peut pas être négatif.')
    .max(40, 'Le temps d’étude ne peut pas dépasser 40 h par semaine.'),
  freeTime: ratingField('Le temps libre'),
  goOut: ratingField('La fréquence des sorties'),
  tutoring: z.boolean(),
  extracurricular: z.boolean(),

  motherEducation: z.enum(educationValues, { error: 'Sélectionnez un niveau d’études.' }),
  fatherEducation: z.enum(educationValues, { error: 'Sélectionnez un niveau d’études.' }),
  health: ratingField('L’état de santé'),
  familyRelation: ratingField('La relation familiale'),
  weekdayAlcohol: alcoholField('La consommation en semaine'),
  weekendAlcohol: alcoholField('La consommation le week-end'),
  wantsHigherEducation: z.boolean(),
}) satisfies z.ZodType<PredictionInput>

export const DEFAULT_PREDICTION_VALUES: PredictionInput = {
  studentName: '',
  studentCode: '',
  age: 17,
  gender: 'female',
  studyTrack: 'science',
  schoolType: 'public',
  area: 'urban',
  previousGrade: 12,
  lastGrade: 12.5,
  failures: 0,
  absences: 4,
  schoolSupport: false,
  studyHoursWeekly: 10,
  freeTime: 3,
  goOut: 2,
  tutoring: false,
  extracurricular: true,
  motherEducation: 'high',
  fatherEducation: 'high',
  health: 4,
  familyRelation: 4,
  weekdayAlcohol: 0,
  weekendAlcohol: 1,
  wantsHigherEducation: true,
}
