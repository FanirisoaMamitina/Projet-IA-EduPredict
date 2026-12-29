import { ApiError, mockDelay } from '@/lib/api/client'
import { createRecord, findRecord } from '@/lib/api/mock-store'
import type { PredictionInput, PredictionRecord } from '@/lib/types/prediction.types'

export async function createPredictionMock(input: PredictionInput): Promise<PredictionRecord> {
  await mockDelay(1100, 1700)

  if (input.previousGrade === 0 && input.lastGrade === 0 && input.studyHoursWeekly > 30) {
    throw new ApiError(
      'Les données fournies sont incohérentes : des notes nulles avec un temps d’étude très élevé ne peuvent pas être analysées.',
      422,
    )
  }

  return createRecord(input)
}

export async function getPredictionMock(id: string): Promise<PredictionRecord> {
  await mockDelay(220, 480)
  const record = findRecord(id)

  if (!record) {
    throw new ApiError('Cette prédiction est introuvable.', 404)
  }

  return record
}
