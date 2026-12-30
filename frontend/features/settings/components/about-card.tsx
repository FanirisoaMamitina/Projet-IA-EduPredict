'use client'

import { SectionCard } from '@/components/shared/section-card'
import { MODEL_VERSION } from '@/lib/api/prediction-model'
import { isApiConfigured } from '@/lib/api/client'

export function AboutCard() {
  const apiConfigured = isApiConfigured()

  const rows = [
    { label: 'Version de l’application', value: '1.0.0' },
    { label: 'Source des données', value: apiConfigured ? 'API FastAPI configurée' : 'Démonstration locale' },
    { label: 'Moteur de prédiction', value: apiConfigured ? 'Service distant' : MODEL_VERSION },
    { label: 'Stockage des analyses', value: apiConfigured ? 'Serveur' : 'Navigateur (local)' },
  ]

  return (
    <SectionCard
      title="À propos d’EduPredict"
      description="Informations sur l’environnement d’exécution de la plateforme."
      bodyClassName="py-4"
      style={{ animationDelay: '160ms' }}
    >
      <dl>
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 border-b border-dashed border-border py-2.5 text-[13px] last:border-0"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right font-medium text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground text-pretty">
        {apiConfigured
          ? 'Les prédictions sont fournies par le backend configuré via NEXT_PUBLIC_API_URL.'
          : 'Aucune API n’est configurée : les prédictions sont simulées et conservées dans ce navigateur. Définissez NEXT_PUBLIC_API_URL pour brancher le backend FastAPI.'}
      </p>
    </SectionCard>
  )
}
