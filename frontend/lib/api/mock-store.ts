import { MODEL_VERSION, scorePrediction } from '@/lib/api/prediction-model'
import type {
  AreaType,
  EducationLevelKey,
  Gender,
  PredictionInput,
  PredictionRecord,
  SchoolType,
  StudyTrack,
} from '@/lib/types/prediction.types'

/**
 * Magasin de données simulé : tient lieu de backend FastAPI pendant la
 * démonstration (jeu de données Student Performance + prédictions créées).
 * Il est uniquement consommé par les fichiers *.mock.ts des features.
 */

const STORAGE_KEY = 'edupredict:mock-db:v1'
const DAY_MS = 86_400_000
const SEED_COUNT = 68

interface MockDatabase {
  seededAt: string
  records: PredictionRecord[]
}

const FIRST_NAMES = [
  'Amina', 'Lucas', 'Sofia', 'Yanis', 'Camille', 'Ibrahim', 'Chloé', 'Mehdi',
  'Léa', 'Noah', 'Fatou', 'Hugo', 'Inès', 'Adam', 'Sarah', 'Rayan',
  'Manon', 'Ilyes', 'Nour', 'Théo', 'Jade', 'Karim', 'Salma', 'Enzo',
  'Mariam', 'Omar', 'Clara', 'Bilal', 'Aya', 'Nathan', 'Lina', 'Youssef',
  'Emma', 'Ismaël', 'Rania', 'Gabriel', 'Assia', 'Malik', 'Zoé', 'Samir',
]

const LAST_NAMES = [
  'Benali', 'Moreau', 'Diallo', 'Lefèvre', 'Haddad', 'Traoré', 'Bernard', 'Ziani',
  'Girard', 'Sow', 'Mercier', 'Bouzid', 'Fontaine', 'Keita', 'Chevalier', 'Mansouri',
  'Roux', 'Camara', 'Perrin', 'Ndiaye', 'Lambert', 'Amrani', 'Dubois', 'Cissé',
  'Marchand', 'Belkacem', 'Renard', 'Fofana', 'Gauthier', 'Saidi',
]

const TRACKS: StudyTrack[] = ['science', 'economics', 'literature', 'technology']
const GENDERS: Gender[] = ['female', 'male']
const SCHOOL_TYPES: SchoolType[] = ['public', 'private']
const AREAS: AreaType[] = ['urban', 'rural']
const EDUCATION: EducationLevelKey[] = ['none', 'primary', 'middle', 'high', 'higher']

function mulberry32(seed: number) {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function weighted<T>(random: () => number, entries: [T, number][]): T {
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0)
  let cursor = random() * total
  for (const [value, weight] of entries) {
    cursor -= weight
    if (cursor <= 0) return value
  }
  return entries[entries.length - 1][0]
}

function generateInput(random: () => number, index: number): PredictionInput {
  const firstName = FIRST_NAMES[(index * 3 + 1) % FIRST_NAMES.length]
  const lastName = LAST_NAMES[(index * 5 + 2) % LAST_NAMES.length]

  const ability = (random() + random() + random()) / 3
  const previousGrade = Math.round(6 + ability * 12 + (random() - 0.5) * 2.4)
  const drift = (random() - 0.45) * 3
  const lastGrade = Math.min(20, Math.max(2, Math.round(previousGrade + drift)))

  return {
    studentName: `${firstName} ${lastName}`,
    studentCode: `ETU-2026-${String(100 + index).padStart(3, '0')}`,
    age: 15 + Math.floor(random() * 6),
    gender: GENDERS[index % 2],
    studyTrack: TRACKS[Math.floor(random() * TRACKS.length)],
    schoolType: weighted(random, [['public', 0.68], ['private', 0.32]]),
    area: weighted(random, [['urban', 0.62], ['rural', 0.38]]),
    previousGrade: Math.min(20, Math.max(2, previousGrade)),
    lastGrade,
    failures: weighted(random, [[0, 0.56], [1, 0.24], [2, 0.12], [3, 0.06], [4, 0.02]]),
    absences: Math.round(random() ** 2 * 34),
    studyHoursWeekly: Math.round(2 + random() * 20),
    tutoring: random() > 0.72,
    schoolSupport: random() > 0.65,
    motherEducation: EDUCATION[2 + Math.floor(random() * 3)],
    fatherEducation: EDUCATION[1 + Math.floor(random() * 4)],
    wantsHigherEducation: random() > 0.3,
    extracurricular: random() > 0.55,
    freeTime: 1 + Math.floor(random() * 5),
    goOut: 1 + Math.floor(random() * 5),
    weekdayAlcohol: Math.floor(random() * 4),
    weekendAlcohol: Math.floor(random() * 6),
    health: 1 + Math.floor(random() * 5),
    familyRelation: 1 + Math.floor(random() * 5),
  }
}

function buildSeed(): MockDatabase {
  const random = mulberry32(20260214)
  const now = Date.now()
  const records: PredictionRecord[] = []

  for (let index = 0; index < SEED_COUNT; index += 1) {
    const input = generateInput(random, index)
    const output = scorePrediction(input)
    const progress = index / (SEED_COUNT - 1)
    const createdAt = new Date(
      now - (104 - progress * 102.5 + (random() - 0.5) * 0.8) * DAY_MS,
    )
    createdAt.setHours(8 + Math.floor(random() * 11), Math.floor(random() * 60), 0, 0)

    records.push({
      id: `seed-${String(index + 1).padStart(4, '0')}`,
      createdAt: createdAt.toISOString(),
      modelVersion: MODEL_VERSION,
      input,
      ...output,
    })
  }

  return { seededAt: new Date(now).toISOString(), records }
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readDatabase(): MockDatabase {
  if (!canUseStorage()) return buildSeed()

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MockDatabase>
      if (Array.isArray(parsed.records) && parsed.records.length > 0) {
        return { seededAt: parsed.seededAt ?? new Date().toISOString(), records: parsed.records }
      }
    }
  } catch {
    // stockage indisponible ou corrompu : on régénère le jeu de démonstration
  }

  const seed = buildSeed()
  writeDatabase(seed)
  return seed
}

function writeDatabase(database: MockDatabase) {
  if (!canUseStorage()) return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(database))
  } catch {
    // quota dépassé : la session reste fonctionnelle en mémoire
  }
}

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `pred-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

export function listRecords(): PredictionRecord[] {
  return [...readDatabase().records].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export function findRecord(id: string): PredictionRecord | undefined {
  return readDatabase().records.find((record) => record.id === id)
}

export function createRecord(input: PredictionInput): PredictionRecord {
  const database = readDatabase()
  const output = scorePrediction(input)
  const record: PredictionRecord = {
    id: createId(),
    createdAt: new Date().toISOString(),
    modelVersion: MODEL_VERSION,
    input,
    ...output,
  }

  writeDatabase({ ...database, records: [record, ...database.records] })
  return record
}

export interface EvolutionBucket {
  label: string
  predictions: number
  averageScore: number
}

const WEEK_MS = 7 * DAY_MS
const SHORT_MONTHS = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
]

function averageOf(values: number[]) {
  if (values.length === 0) return 0
  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10
}

export function buildWeeklyEvolution(records: PredictionRecord[], weeks = 10): EvolutionBucket[] {
  const now = Date.now()

  return Array.from({ length: weeks }, (_, index) => {
    // Fenêtres glissantes de 7 jours : le dernier point correspond aux 7 derniers jours.
    const bucketEnd = now - (weeks - 1 - index) * WEEK_MS
    const bucketStart = bucketEnd - WEEK_MS
    const bucket = records.filter((record) => {
      const time = new Date(record.createdAt).getTime()
      return time >= bucketStart && time < bucketEnd
    })
    const startDate = new Date(bucketStart)

    return {
      label: `${startDate.getDate()} ${SHORT_MONTHS[startDate.getMonth()]}`,
      predictions: bucket.length,
      averageScore: averageOf(bucket.map((record) => record.score)),
    }
  })
}

export function buildMonthlyEvolution(records: PredictionRecord[], months = 6): EvolutionBucket[] {
  const now = new Date()

  return Array.from({ length: months }, (_, index) => {
    const offset = months - 1 - index
    const bucketStart = new Date(now.getFullYear(), now.getMonth() - offset, 1).getTime()
    const bucketEnd = new Date(now.getFullYear(), now.getMonth() - offset + 1, 1).getTime()
    const bucket = records.filter((record) => {
      const time = new Date(record.createdAt).getTime()
      return time >= bucketStart && time < bucketEnd
    })
    const startDate = new Date(bucketStart)

    return {
      label: `${SHORT_MONTHS[startDate.getMonth()]} ${String(startDate.getFullYear()).slice(2)}`,
      predictions: bucket.length,
      averageScore: averageOf(bucket.map((record) => record.score)),
    }
  })
}

export { MODEL_VERSION }
