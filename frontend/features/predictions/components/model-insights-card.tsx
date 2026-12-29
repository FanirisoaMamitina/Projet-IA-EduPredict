'use client'

import { BrainCircuit, Gauge, ListChecks } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const STEPS = [
  {
    icon: ListChecks,
    title: 'Renseignez le profil',
    description: 'Les 20 variables clés du dataset Student Performance sont collectées en une seule fois.',
  },
  {
    icon: BrainCircuit,
    title: 'Le modèle analyse',
    description: 'Chaque variable est pondérée puis combinée pour estimer un score de performance sur 100.',
  },
  {
    icon: Gauge,
    title: 'Interprétez le résultat',
    description: 'Vous obtenez un niveau, une note estimée, un score de confiance et les facteurs décisifs.',
  },
]

export function ModelInsightsCard() {
  return (
    <Card className="animate-rise gap-4 rounded-2xl border border-border bg-muted/40 py-5 ring-0" style={{ animationDelay: '90ms' }}>
      <CardHeader className="px-5">
        <CardTitle className="text-[15px] font-semibold text-foreground">Comment fonctionne l’analyse</CardTitle>
        <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
          Trois étapes, un résultat immédiatement exploitable.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5">
        <ol className="relative space-y-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="flex gap-3">
                <span className="flex flex-col items-center">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-primary-text ring-1 ring-border">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  {index < STEPS.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-border" aria-hidden />
                  )}
                </span>
                <div className="pb-1">
                  <p className="text-[13px] font-semibold text-foreground">
                    <span className="mr-1.5 text-muted-foreground">{index + 1}.</span>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground text-pretty">
                    {step.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}
