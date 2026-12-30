export interface NumericOption {
  value: number
  label: string
}

export const FREE_TIME_OPTIONS: NumericOption[] = [
  { value: 1, label: 'Très peu' },
  { value: 2, label: 'Peu' },
  { value: 3, label: 'Modéré' },
  { value: 4, label: 'Beaucoup' },
  { value: 5, label: 'Énormément' },
]

export const GO_OUT_OPTIONS: NumericOption[] = [
  { value: 1, label: 'Jamais' },
  { value: 2, label: 'Rarement' },
  { value: 3, label: 'Parfois' },
  { value: 4, label: 'Souvent' },
  { value: 5, label: 'Très souvent' },
]

export const HEALTH_OPTIONS: NumericOption[] = [
  { value: 1, label: 'Très fragile' },
  { value: 2, label: 'Fragile' },
  { value: 3, label: 'Correcte' },
  { value: 4, label: 'Bonne' },
  { value: 5, label: 'Excellente' },
]

export const FAMILY_RELATION_OPTIONS: NumericOption[] = [
  { value: 1, label: 'Très dégradée' },
  { value: 2, label: 'Tendue' },
  { value: 3, label: 'Correcte' },
  { value: 4, label: 'Bonne' },
  { value: 5, label: 'Très harmonieuse' },
]

export const ALCOHOL_OPTIONS: NumericOption[] = [
  { value: 0, label: 'Jamais' },
  { value: 1, label: 'Très rarement' },
  { value: 2, label: 'Rarement' },
  { value: 3, label: 'Parfois' },
  { value: 4, label: 'Souvent' },
  { value: 5, label: 'Très souvent' },
]
