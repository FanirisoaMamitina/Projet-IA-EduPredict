export type {
  CreatePredictionDto,
  PredictionFactor,
  PredictionInput,
  PredictionModelOutput,
  PredictionRecord,
} from '@/lib/types/prediction.types'

export type TextFieldName = 'studentName' | 'studentCode'

export type NumberFieldName =
  | 'age'
  | 'previousGrade'
  | 'lastGrade'
  | 'failures'
  | 'absences'
  | 'studyHoursWeekly'

export type SelectFieldName =
  | 'gender'
  | 'studyTrack'
  | 'schoolType'
  | 'area'
  | 'motherEducation'
  | 'fatherEducation'
  | 'freeTime'
  | 'goOut'
  | 'weekdayAlcohol'
  | 'weekendAlcohol'
  | 'health'
  | 'familyRelation'

export type SwitchFieldName =
  | 'tutoring'
  | 'schoolSupport'
  | 'wantsHigherEducation'
  | 'extracurricular'

export interface Recommendation {
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
}
