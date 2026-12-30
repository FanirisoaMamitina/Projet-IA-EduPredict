'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Plus, RefreshCw, TriangleAlert } from 'lucide-react'
import { EmptyState } from '@/components/shared/empty-state'
import { PageHeader } from '@/components/shared/page-header'
import { Button, buttonVariants } from '@/components/ui/button'
import { HistoryFilters } from '@/features/history/components/history-filters'
import { HistoryPagination } from '@/features/history/components/history-pagination'
import { HistoryTable } from '@/features/history/components/history-table'
import { PredictionDetailSheet } from '@/features/history/components/prediction-detail-sheet'
import { useHistory } from '@/features/history/hooks/use-history'

export function HistoryPage() {
  const history = useHistory()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const hasActiveFilters = history.query.search.trim() !== '' || history.query.level !== 'all'

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Historique"
        title="Toutes les prédictions"
        description="Recherchez, filtrez et triez les analyses enregistrées. Sélectionnez une ligne pour afficher le détail complet."
        actions={
          <Link
            href="/dashboard/predictions"
            className={buttonVariants({ className: 'h-10 rounded-xl px-4' })}
          >
            <Plus className="size-4" aria-hidden />
            Nouvelle prédiction
          </Link>
        }
      />

      {history.error && !history.result ? (
        <EmptyState
          icon={TriangleAlert}
          title="Impossible de charger l’historique"
          description={history.error.message}
          action={
            <Button variant="outline" onClick={history.retry} className="h-10 rounded-xl">
              <RefreshCw className="size-4" aria-hidden />
              Réessayer
            </Button>
          }
        />
      ) : (
        <div className="animate-rise overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <HistoryFilters
            search={history.query.search}
            level={history.query.level}
            hasActiveFilters={hasActiveFilters}
            onSearchChange={history.setSearch}
            onLevelChange={history.setLevel}
            onReset={history.resetFilters}
          />

          <div className="border-t border-border">
            <HistoryTable
              rows={history.rows}
              sortBy={history.query.sortBy}
              sortDirection={history.query.sortDirection}
              isLoading={history.isLoading}
              isRefreshing={history.isValidating}
              hasActiveFilters={hasActiveFilters}
              onSort={history.toggleSort}
              onSelect={setSelectedId}
              onResetFilters={history.resetFilters}
            />
          </div>

          {!history.isLoading && history.total > 0 && (
            <HistoryPagination
              page={history.page}
              totalPages={history.totalPages}
              total={history.total}
              pageSize={history.query.pageSize}
              onPageChange={history.setPage}
            />
          )}
        </div>
      )}

      <PredictionDetailSheet
        predictionId={selectedId}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      />
    </div>
  )
}
