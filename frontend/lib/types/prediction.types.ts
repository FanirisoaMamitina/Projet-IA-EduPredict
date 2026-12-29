import type { PerformanceLevel } from './domain.types'

/**
 * Contrat d'échange avec l'API de prédiction (FastAPI).
 * Toute hypothèse sur la forme des données est centralisée ici afin de
 * pouvoir être adaptée côté serveur sans toucher aux composants.
 */

export type Gender = 'female' | 'male'
export type SchoolType = 'public' | 'private'
export type AreaType = 'urban' | 'rural'
export type StudyTrack = 'science' | 'economics' | 'literature' | 'technology'
export type EducationLevelKey = 'none' | 'primary' | 'middle' | 'high' | 'higher'

export interface PredictionInput {
  studentName: string
  studentCode: string
  age: number
  gender: Gender
  studyTrack: StudyTrack
  schoolType: SchoolType
  area: AreaType
  previousGrade: number
  lastGrade: number
  failures: number
  absences: number
  studyHoursWeekly: number
  tutoring: boolean
  schoolSupport: boolean
  motherEducation: EducationLevelKey
  fatherEducation: EducationLevelKey
  wantsHigherEducation: boolean
  extracurricular: boolean
  freeTime: number
  goOut: number
  weekdayAlcohol: number
  weekendAlcohol: number
  health: number
  familyRelation: number
}

export interface PredictionFactor {
  key: string
  label: string
  detail: string
  impact: number
  direction: 'positive' | 'negative' | 'neutral'
}

export interface PredictionModelOutput {
  level: PerformanceLevel
  score: number
  predictedGrade: number
  confidence: number
  factors: PredictionFactor[]
}

export interface PredictionRecord extends PredictionModelOutput {
  id: string
  createdAt: string
  modelVersion: string
  input: PredictionInput
}

/** Payload envoyé à POST /predictions */
export type CreatePredictionDto = PredictionInput
