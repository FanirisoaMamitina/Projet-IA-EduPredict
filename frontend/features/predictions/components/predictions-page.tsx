'use client'

import { TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { ModelInsightsCard } from '@/features/predictions/components/model-insights-card'
import { PredictionForm } from '@/features/predictions/components/prediction-form'
import { PredictionProfilePreview } from '@/features/predictions/components/prediction-profile-preview'
import { PredictionResult } from '@/features/predictions/components/prediction-result'
import { useCreatePrediction } from '@/features/predictions/hooks/use-create-prediction'
import { usePredictionForm } from '@/features/predictions/hooks/use-prediction-form'

export function PredictionsPage() {
  const form = usePredictionForm()
  const { submit, reset, result, isPending, errorMessage } = useCreatePrediction()

  if (result) {
    return <PredictionResult record={result} onReset={reset} />
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Nouvelle prédiction"
        title="Évaluer le profil académique d’un étudiant"
        description="Renseignez les informations disponibles : le modèle croise 20 variables et estime le niveau de performance en quelques secondes."
      />

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/8 px-4 py-3 text-[13px] leading-relaxed text-destructive"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">L’analyse n’a pas pu aboutir</p>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_336px]">
        <PredictionForm form={form} onSubmit={submit} isPending={isPending} />

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <PredictionProfilePreview form={form} />
          <ModelInsightsCard />
        </aside>
      </div>
    </div>
  )
}
