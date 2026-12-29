'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Check, Monitor, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { runWithThemeTransition } from '@/lib/theme/theme-transition'
import { cn } from '@/lib/utils'

const THEME_OPTIONS = [
  { value: 'light', label: 'Clair', icon: Sun },
  { value: 'dark', label: 'Sombre', icon: Moon },
  { value: 'system', label: 'Système', icon: Monitor },
] as const

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-9 rounded-xl text-muted-foreground hover:text-foreground"
            aria-label="Changer de thème"
          />
        }
      >
        {isDark ? <Moon className="size-4.5" aria-hidden /> : <Sun className="size-4.5" aria-hidden />}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={10} className="w-44 p-1.5">
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon
          const active = mounted && theme === option.value
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => runWithThemeTransition(() => setTheme(option.value))}
              className={cn('gap-2 px-2 py-1.5', active && 'font-semibold text-primary-text')}
            >
              <Icon className="size-4" aria-hidden />
              {option.label}
              {active && <Check className="ml-auto size-3.5" aria-hidden />}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
