'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { PredictionInput } from '@/features/predictions/types/prediction.types'
import {
  DEFAULT_PREDICTION_VALUES,
  predictionSchema,
} from '@/features/predictions/types/prediction.schema'

export function usePredictionForm() {
  return useForm<PredictionInput>({
    resolver: zodResolver(predictionSchema),
    defaultValues: DEFAULT_PREDICTION_VALUES,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })
}
