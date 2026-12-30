'use client'

import { useCallback, useState } from 'react'
import { useSWRConfig } from 'swr'
import { toast } from 'sonner'
import { ApiError } from '@/lib/api/client'
import { LEVEL_META } from '@/lib/constants/prediction-options'
import type { PredictionInput, PredictionRecord } from '@/lib/types/prediction.types'
import { createPrediction } from '@/features/predictions/services/predictions.api'

function shouldRevalidate(key: unknown) {
  if (typeof key === 'string') return key === 'dashboard' || key === 'notifications'
  return Array.isArray(key) && (key[0] === 'history' || key[0] === 'analytics')
}

export function useCreatePrediction() {
  const { mutate } = useSWRConfig()
  const [result, setResult] = useState<PredictionRecord | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const submit = useCallback(
    async (input: PredictionInput) => {
      setIsPending(true)
      setErrorMessage(null)

      try {
        const record = await createPrediction(input)
        setResult(record)
        toast.success('Prédiction terminée', {
          description: `${record.input.studentName} — ${LEVEL_META[record.level].label.toLowerCase()} (${record.score}/100)`,
        })
        void mutate(shouldRevalidate)
        if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
      } catch (error) {
        const message =
          error instanceof ApiError
            ? error.message
            : "L'analyse n'a pas pu aboutir. Merci de réessayer dans un instant."
        setErrorMessage(message)
        toast.error("Échec de l'analyse", { description: message })
      } finally {
        setIsPending(false)
      }
    },
    [mutate],
  )

  const reset = useCallback(() => {
    setResult(null)
    setErrorMessage(null)
  }, [])

  return { submit, reset, result, isPending, errorMessage }
}
