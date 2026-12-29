import type { PerformanceLevel } from '@/lib/types/domain.types'
import type {
  AreaType,
  EducationLevelKey,
  Gender,
  SchoolType,
  StudyTrack,
} from '@/lib/types/prediction.types'

export interface Option<T extends string = string> {
  value: T
  label: string
}

export const LEVEL_ORDER: PerformanceLevel[] = ['low', 'medium', 'high']

export const LEVEL_META: Record<
  PerformanceLevel,
  {
    label: string
    shortLabel: string
    description: string
    tone: 'warning' | 'primary' | 'success'
    color: string
  }
> = {
  low: {
    label: 'Risque élevé',
    shortLabel: 'Élevé',
    description: 'Un accompagnement renforcé est recommandé pour cet étudiant.',
    tone: 'warning',
    color: 'var(--color-level-low)',
  },
  medium: {
    label: 'Risque moyen',
    shortLabel: 'Moyen',
    description: 'Un suivi ciblé est conseillé.',
    tone: 'primary',
    color: 'var(--color-level-medium)',
  },
  high: {
    label: 'Risque faible',
    shortLabel: 'Faible',
    description: 'Un suivi régulier suffit à ce stade.',
    tone: 'success',
    color: 'var(--color-level-high)',
  },
}

export const GENDER_OPTIONS: Option<Gender>[] = [
  { value: 'female', label: 'Féminin' },
  { value: 'male', label: 'Masculin' },
]

export const TRACK_OPTIONS: Option<StudyTrack>[] = [
  { value: 'science', label: 'Sciences' },
  { value: 'economics', label: 'Économie & gestion' },
  { value: 'literature', label: 'Lettres' },
  { value: 'technology', label: 'Technologie' },
]

export const SCHOOL_TYPE_OPTIONS: Option<SchoolType>[] = [
  { value: 'public', label: 'Établissement public' },
  { value: 'private', label: 'Établissement privé' },
]

export const AREA_OPTIONS: Option<AreaType>[] = [
  { value: 'urban', label: 'Milieu urbain' },
  { value: 'rural', label: 'Milieu rural' },
]

export const EDUCATION_LEVEL_OPTIONS: Option<EducationLevelKey>[] = [
  { value: 'none', label: 'Sans scolarité' },
  { value: 'primary', label: 'Primaire' },
  { value: 'middle', label: 'Collège' },
  { value: 'high', label: 'Lycée' },
  { value: 'higher', label: 'Études supérieures' },
]

export const FREQUENCY_OPTIONS = [
  { value: '1', label: 'Jamais' },
  { value: '2', label: 'Rarement' },
  { value: '3', label: 'Parfois' },
  { value: '4', label: 'Souvent' },
  { value: '5', label: 'Très souvent' },
]

export function labelOf<T extends string>(options: Option<T>[], value: T): string {
  return options.find((option) => option.value === value)?.label ?? value
}
