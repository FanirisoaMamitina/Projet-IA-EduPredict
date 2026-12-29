import { API_ENDPOINTS, apiClient, isApiConfigured } from '@/lib/api/client'
import type { CreatePredictionDto, PredictionRecord } from '@/lib/types/prediction.types'
import { createPredictionMock, getPredictionMock } from '@/features/predictions/services/predictions.mock'

/**
 * Service de prédiction isolé : seul point d'entrée pour lancer une analyse.
 * Le passage au backend FastAPI ne modifie que ce fichier.
 */
export async function createPrediction(payload: CreatePredictionDto): Promise<PredictionRecord> {
  if (!isApiConfigured()) return createPredictionMock(payload)

  return apiClient.post<PredictionRecord>(API_ENDPOINTS.predictions.predict, payload)
}

export async function getPrediction(id: string): Promise<PredictionRecord> {
  if (!isApiConfigured()) return getPredictionMock(id)

  return apiClient.get<PredictionRecord>(API_ENDPOINTS.predictions.detail(id))
}
