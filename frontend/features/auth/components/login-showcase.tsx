import { BrainCircuit, ChartColumn, ShieldCheck } from 'lucide-react'
import { LevelBadge } from '@/components/shared/level-badge'
import { Logo } from '@/components/shared/logo'
import { ScoreGauge } from '@/components/shared/score-gauge'

const HIGHLIGHTS = [
  {
    icon: BrainCircuit,
    title: 'Analyse multifactorielle',
    description: 'Notes, assiduité, habitudes d’étude et contexte familial sont croisés par le modèle.',
  },
  {
    icon: ShieldCheck,
    title: 'Score de confiance',
    description: 'Chaque estimation est accompagnée de son niveau de fiabilité pour éclairer la décision.',
  },
  {
    icon: ChartColumn,
    title: 'Suivi des cohortes',
    description: 'Historique filtrable et analyses visuelles pour repérer les élèves à accompagner.',
  },
]

export function LoginShowcase() {
  return (
    <section
      aria-label="Présentation de la plateforme EduPredict"
      className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col lg:justify-between lg:gap-7 lg:border-r lg:border-sidebar-border lg:p-11 xl:p-14"
    >
      <div className="relative">
        <Logo href="/login" className="text-sidebar-foreground" textClassName="text-sidebar-foreground" />
      </div>

      <div className="relative max-w-lg space-y-6">
        <div className="space-y-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-text dark:text-chart-2">
            Prédiction académique par Machine Learning
          </p>
          <h2 className="text-[31px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance xl:text-[36px]">
            Transformez les données scolaires en{' '}
            <span className="text-primary-text dark:text-chart-2">décisions pédagogiques</span> éclairées.
          </h2>
          <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
            EduPredict estime le niveau de performance d’un étudiant en quelques secondes et met en
            évidence les facteurs qui pèsent sur sa réussite.
          </p>
        </div>

        <ul className="space-y-3">
          {HIGHLIGHTS.map((highlight) => {
            const Icon = highlight.icon
            return (
              <li key={highlight.title} className="flex gap-3.5">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-primary-text ring-1 ring-border dark:text-chart-2">
                  <Icon className="size-4.5" aria-hidden />
                </span>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-sidebar-foreground">{highlight.title}</p>
                  <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
                    {highlight.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="relative max-w-md">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          Aperçu d’un résultat
        </p>
        <div className="rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-card-hover">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-primary/12 text-xs font-semibold text-primary-text">
              LM
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-card-foreground">Léa Moreau</p>
              <p className="truncate text-xs text-muted-foreground">Terminale · Filière scientifique</p>
            </div>
            <LevelBadge level="high" size="sm" />
          </div>
          <div className="mt-4 flex items-center gap-4">
            <ScoreGauge score={82.4} level="high" size="sm" />
            <dl className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Note estimée</dt>
                <dd className="font-mono text-[13px] font-medium text-card-foreground">16,5 / 20</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Confiance du modèle</dt>
                <dd className="font-mono text-[13px] font-medium text-card-foreground">92 %</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">Facteur principal</dt>
                <dd className="font-medium text-level-high">Temps d’étude</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-muted-foreground">
          Données de démonstration · aucune information réelle n’est utilisée.
        </p>
      </div>
    </section>
  )
}
