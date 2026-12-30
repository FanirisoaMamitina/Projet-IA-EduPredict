'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn, formatNumber } from '@/lib/utils'

interface HistoryPaginationProps {
  page: number
  totalPages: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
}

function buildPageItems(page: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)

  const items: (number | 'ellipsis')[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  if (start > 2) items.push('ellipsis')
  for (let current = start; current <= end; current += 1) items.push(current)
  if (end < totalPages - 1) items.push('ellipsis')
  items.push(totalPages)

  return items
}

export function HistoryPagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}: HistoryPaginationProps) {
  const firstItem = total === 0 ? 0 : (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, total)
  const pageItems = buildPageItems(page, totalPages)

  return (
    <nav
      aria-label="Pagination de l’historique"
      className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <p className="text-xs tabular-nums text-muted-foreground">
        Affichage de <span className="font-semibold text-foreground">{firstItem}</span> à{' '}
        <span className="font-semibold text-foreground">{lastItem}</span> sur{' '}
        <span className="font-semibold text-foreground">{formatNumber(total)}</span> prédiction
        {total > 1 ? 's' : ''}
      </p>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Page précédente"
          className="rounded-lg"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </Button>

        <div className="hidden items-center gap-1 sm:flex">
          {pageItems.map((item, index) =>
            item === 'ellipsis' ? (
              <span
                key={`ellipsis-${index}`}
                className="px-1.5 text-xs text-muted-foreground"
                aria-hidden
              >
                …
              </span>
            ) : (
              <Button
                key={item}
                variant={item === page ? 'default' : 'ghost'}
                size="icon-sm"
                onClick={() => onPageChange(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                className={cn('rounded-lg font-mono text-xs', item !== page && 'text-muted-foreground')}
              >
                {item}
              </Button>
            ),
          )}
        </div>

        <span className="px-2 text-xs text-muted-foreground sm:hidden">
          Page {page} / {totalPages}
        </span>

        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Page suivante"
          className="rounded-lg"
        >
          <ChevronRight className="size-4" aria-hidden />
        </Button>
      </div>
    </nav>
  )
}
