'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Monitor, Moon, Sun } from 'lucide-react'
import { SectionCard } from '@/components/shared/section-card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { useAppearancePreferences } from '@/features/settings/hooks/use-appearance-preferences'
import { runWithThemeTransition } from '@/lib/theme/theme-transition'
import { cn } from '@/lib/utils'

const THEME_OPTIONS = [
  { value: 'light', label: 'Clair', description: 'Interface lumineuse pour travailler de jour.', icon: Sun },
  { value: 'dark', label: 'Sombre', description: 'Réduit la fatigue visuelle en faible luminosité.', icon: Moon },
  { value: 'system', label: 'Système', description: 'Suit automatiquement le thème de l’appareil.', icon: Monitor },
] as const

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme()
  const { preferences, setReducedMotion } = useAppearancePreferences()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const activeTheme = mounted ? (theme ?? 'light') : 'light'

  return (
    <SectionCard
      title="Préférences d’affichage"
      description="Choisissez le thème et le niveau d’animation de l’interface."
      bodyClassName="space-y-6"
      style={{ animationDelay: '80ms' }}
    >
      <div className="space-y-3">
        <p id="theme-label" className="text-[13px] font-medium text-foreground">
          Thème de l’interface
        </p>
        <RadioGroup
          aria-labelledby="theme-label"
          value={activeTheme}
          onValueChange={(value) => runWithThemeTransition(() => setTheme(String(value)))}
          className="grid gap-2.5"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon
            const active = activeTheme === option.value

            return (
              <Label
                key={option.value}
                htmlFor={`theme-${option.value}`}
                className={cn(
                  'flex cursor-pointer items-center gap-3.5 rounded-xl border p-3.5 transition-colors duration-200 ease-out',
                  active
                    ? 'border-primary/40 bg-primary/5 ring-1 ring-primary/25'
                    : 'border-border bg-card hover:border-primary/25',
                )}
              >
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-xl',
                    active ? 'bg-primary/12 text-primary-text' : 'bg-muted text-muted-foreground',
                  )}
                >
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold text-foreground">{option.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground text-pretty">
                    {option.description}
                  </span>
                </span>
                <RadioGroupItem
                  id={`theme-${option.value}`}
                  value={option.value}
                  aria-label={option.label}
                />
              </Label>
            )
          })}
        </RadioGroup>
      </div>

      <div className="space-y-3 border-t border-border pt-5">
        <p className="text-[13px] font-medium text-foreground">Animations</p>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-3.5 py-3">
          <div className="space-y-0.5">
            <Label htmlFor="pref-reduced-motion" className="block cursor-pointer text-[13px] font-medium text-foreground">
              Réduire les animations
            </Label>
            <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
              Désactive les transitions et les apparitions progressives des cartes et graphiques.
            </p>
          </div>
          <Switch
            id="pref-reduced-motion"
            checked={preferences.reducedMotion}
            onCheckedChange={setReducedMotion}
          />
        </div>
      </div>
    </SectionCard>
  )
}
