'use client'

import Link from 'next/link'
import { ArrowDown, ArrowUp, ArrowUpDown, Eye, SearchX, Sparkles } from 'lucide-react'
import { EmptyState } from '@/components/shared/empty-state'
import { LevelBadge } from '@/components/shared/level-badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { HistoryRow, HistorySortField } from '@/features/history/types/history.types'
import { TRACK_OPTIONS, labelOf } from '@/lib/constants/prediction-options'
import type { SortDirection } from '@/lib/types/domain.types'
import { cn, formatDate, formatNumber, formatPercent, getInitials } from '@/lib/utils'

interface SortButtonProps {
  field: HistorySortField
  label: string
  sortBy: HistorySortField
  sortDirection: SortDirection
  onSort: (field: HistorySortField) => void
}

function SortButton({ field, label, sortBy, sortDirection, onSort }: SortButtonProps) {
  const active = sortBy === field
  const Icon = !active ? ArrowUpDown : sortDirection === 'asc' ? ArrowUp : ArrowDown

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground outline-none transition-colors duration-200 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {label}
      <Icon className={cn('size-3.5', active && 'text-primary-text')} aria-hidden />
    </button>
  )
}

interface HistoryTableProps {
  rows: HistoryRow[]
  sortBy: HistorySortField
  sortDirection: SortDirection
  isLoading: boolean
  isRefreshing: boolean
  hasActiveFilters: boolean
  onSort: (field: HistorySortField) => void
  onSelect: (id: string) => void
  onResetFilters: () => void
}

const COLUMN_COUNT = 7

export function HistoryTable({
  rows,
  sortBy,
  sortDirection,
  isLoading,
  isRefreshing,
  hasActiveFilters,
  onSort,
  onSelect,
  onResetFilters,
}: HistoryTableProps) {
  const ariaSort = (field: HistorySortField): 'ascending' | 'descending' | 'none' => {
    if (sortBy !== field) return 'none'
    return sortDirection === 'asc' ? 'ascending' : 'descending'
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/40 hover:bg-muted/40">
          <TableHead aria-sort={ariaSort('studentName')} className="h-11 pl-5 sm:pl-6">
            <SortButton
              field="studentName"
              label="Étudiant"
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </TableHead>
          <TableHead className="hidden h-11 md:table-cell">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Filière
            </span>
          </TableHead>
          <TableHead aria-sort={ariaSort('createdAt')} className="h-11">
            <SortButton
              field="createdAt"
              label="Date"
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </TableHead>
          <TableHead aria-sort={ariaSort('level')} className="h-11">
            <SortButton
              field="level"
              label="Niveau"
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </TableHead>
          <TableHead aria-sort={ariaSort('score')} className="h-11">
            <SortButton
              field="score"
              label="Score"
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </TableHead>
          <TableHead aria-sort={ariaSort('confidence')} className="hidden h-11 lg:table-cell">
            <SortButton
              field="confidence"
              label="Confiance"
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </TableHead>
          <TableHead className="h-11 pr-5 text-right sm:pr-6">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody
        className={cn(
          'transition-opacity duration-200 ease-out',
          isRefreshing && !isLoading && 'opacity-55',
        )}
      >
        {isLoading &&
          Array.from({ length: 6 }).map((_, index) => (
            <TableRow key={`skeleton-${index}`} className="hover:bg-transparent">
              <TableCell className="py-3.5 pl-5 sm:pl-6">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-9 shrink-0 rounded-xl bg-muted" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-3.5 w-28 bg-muted" />
                    <Skeleton className="h-3 w-20 bg-muted" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden py-3.5 md:table-cell">
                <Skeleton className="h-3.5 w-24 bg-muted" />
              </TableCell>
              <TableCell className="py-3.5">
                <Skeleton className="h-3.5 w-20 bg-muted" />
              </TableCell>
              <TableCell className="py-3.5">
                <Skeleton className="h-5 w-16 rounded-full bg-muted" />
              </TableCell>
              <TableCell className="py-3.5">
                <div className="flex items-center gap-2.5">
                  <Skeleton className="h-3.5 w-10 bg-muted" />
                  <Skeleton className="hidden h-1.5 w-16 rounded-full bg-muted sm:block" />
                </div>
              </TableCell>
              <TableCell className="hidden py-3.5 lg:table-cell">
                <Skeleton className="h-3.5 w-10 bg-muted" />
              </TableCell>
              <TableCell className="py-3.5 pr-5 sm:pr-6">
                <Skeleton className="ml-auto size-7 rounded-lg bg-muted" />
              </TableCell>
            </TableRow>
          ))}

        {!isLoading && rows.length === 0 && (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={COLUMN_COUNT} className="p-5 sm:p-6">
              <EmptyState
                className="border-0 bg-transparent py-10 shadow-none"
                icon={SearchX}
                title="Aucune prédiction ne correspond"
                description={
                  hasActiveFilters
                    ? 'Modifiez votre recherche ou réinitialisez les filtres pour retrouver les analyses enregistrées.'
                    : 'L’historique est vide pour le moment. Lancez une première prédiction pour commencer.'
                }
                action={
                  hasActiveFilters ? (
                    <Button variant="outline" size="sm" onClick={onResetFilters} className="h-9 rounded-lg">
                      Réinitialiser les filtres
                    </Button>
                  ) : (
                    <Link
                      href="/dashboard/predictions"
                      className={buttonVariants({ size: 'sm', className: 'h-9 rounded-lg px-3 text-xs' })}
                    >
                      <Sparkles className="size-3.5" aria-hidden />
                      Nouvelle prédiction
                    </Link>
                  )
                }
              />
            </TableCell>
          </TableRow>
        )}

        {rows.map((row) => (
          <TableRow
            key={row.id}
            tabIndex={0}
            onClick={() => onSelect(row.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelect(row.id)
              }
            }}
            className="group cursor-pointer outline-none transition-colors duration-200 ease-out hover:bg-muted/50 focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
          >
            <TableCell className="py-3.5 pl-5 sm:pl-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-[11px] font-semibold text-primary-text">
                  {getInitials(row.studentName)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-foreground">
                    {row.studentName}
                  </p>
                  <p className="truncate text-xs tabular-nums text-muted-foreground">
                    {row.studentCode || 'Sans matricule'}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell className="hidden py-3.5 text-[13px] text-muted-foreground md:table-cell">
              {labelOf(TRACK_OPTIONS, row.studyTrack)}
            </TableCell>
            <TableCell className="py-3.5 text-[13px] tabular-nums text-muted-foreground">
              {formatDate(row.createdAt)}
            </TableCell>
            <TableCell className="py-3.5">
              <LevelBadge level={row.level} size="sm" />
            </TableCell>
            <TableCell className="py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-10 font-mono text-[13px] font-medium tabular-nums text-foreground">
                  {formatNumber(row.score, 1)}
                </span>
                <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-muted sm:block">
                  <span
                    className={cn(
                      'block h-full rounded-full',
                      row.level === 'high'
                        ? 'bg-level-high'
                        : row.level === 'medium'
                          ? 'bg-level-medium'
                          : 'bg-level-low',
                    )}
                    style={{ width: `${row.score}%` }}
                  />
                </span>
              </div>
            </TableCell>
            <TableCell className="hidden py-3.5 font-mono text-[13px] tabular-nums text-muted-foreground lg:table-cell">
              {formatPercent(row.confidence)}
            </TableCell>
            <TableCell className="py-3.5 pr-5 text-right sm:pr-6">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={(event) => {
                  event.stopPropagation()
                  onSelect(row.id)
                }}
                aria-label={`Voir le détail de la prédiction de ${row.studentName}`}
                className="rounded-lg text-muted-foreground hover:text-foreground"
              >
                <Eye className="size-4" aria-hidden />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
