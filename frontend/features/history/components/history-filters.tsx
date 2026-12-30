'use client'

import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { HistoryLevelFilter } from '@/features/history/types/history.types'
import { LEVEL_META } from '@/lib/constants/prediction-options'

const LEVEL_FILTER_OPTIONS: { value: HistoryLevelFilter; label: string }[] = [
  { value: 'all', label: 'Tous les niveaux' },
  { value: 'low', label: LEVEL_META.low.label },
  { value: 'medium', label: LEVEL_META.medium.label },
  { value: 'high', label: LEVEL_META.high.label },
]

interface HistoryFiltersProps {
  search: string
  level: HistoryLevelFilter
  hasActiveFilters: boolean
  onSearchChange: (value: string) => void
  onLevelChange: (value: HistoryLevelFilter) => void
  onReset: () => void
}

export function HistoryFilters({
  search,
  level,
  hasActiveFilters,
  onSearchChange,
  onLevelChange,
  onReset,
}: HistoryFiltersProps) {
  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="relative w-full sm:max-w-xs">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          id="history-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Nom de l’étudiant ou matricule…"
          aria-label="Rechercher une prédiction par étudiant ou matricule"
          className="h-10 w-full rounded-xl border-input bg-card pl-9 pr-3 dark:bg-background/70 text-sm shadow-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select<HistoryLevelFilter>
          items={LEVEL_FILTER_OPTIONS}
          value={level}
          onValueChange={(value) => onLevelChange(value ?? 'all')}
        >
          <SelectTrigger
            aria-label="Filtrer par niveau de performance"
            className="h-10 w-[196px] rounded-xl border-input bg-card px-3 text-sm dark:bg-background/70"
          >
            <SlidersHorizontal className="size-4 text-muted-foreground" aria-hidden />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            {LEVEL_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value} className="py-1.5">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-10 rounded-xl px-3 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Réinitialiser
          </Button>
        )}
      </div>
    </div>
  )
}
