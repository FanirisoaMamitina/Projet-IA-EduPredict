'use client'

import Link from 'next/link'
import { ArrowRight, ChartColumn, History, Sparkles } from 'lucide-react'
import { SectionCard } from '@/components/shared/section-card'

const QUICK_LINKS = [
  {
    href: '/dashboard/predictions',
    label: 'Nouvelle prédiction',
    description: 'Analyser le profil d’un étudiant en quelques secondes.',
    icon: Sparkles,
  },
  {
    href: '/dashboard/history',
    label: 'Historique',
    description: 'Rechercher et filtrer les prédictions passées.',
    icon: History,
  },
  {
    href: '/dashboard/analytics',
    label: 'Analyses',
    description: 'Explorer les tendances et la répartition des niveaux.',
    icon: ChartColumn,
  },
]

export function QuickLinksCard() {
  return (
    <SectionCard
      title="Accès rapides"
      description="Naviguez directement vers les actions fréquentes."
      style={{ animationDelay: '300ms' }}
      bodyClassName="px-3 py-3 sm:px-3 sm:py-3"
    >
      <ul className="space-y-1.5">
        {QUICK_LINKS.map((link) => {
          const Icon = link.icon
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex items-center gap-3.5 rounded-xl px-3 py-3 outline-none transition-colors duration-200 ease-out hover:bg-muted/60 focus-visible:bg-muted/60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-text transition-colors duration-200 ease-out group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold text-foreground">
                    {link.label}
                  </span>
                  <span className="block text-xs leading-relaxed text-muted-foreground text-pretty">
                    {link.description}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
