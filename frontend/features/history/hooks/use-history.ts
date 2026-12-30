'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import useSWR from 'swr'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import { listHistory } from '@/features/history/services/history.api'
import type {
  HistoryLevelFilter,
  HistoryQuery,
  HistorySortField,
} from '@/features/history/types/history.types'

const INITIAL_QUERY: HistoryQuery = {
  search: '',
  level: 'all',
  sortBy: 'createdAt',
  sortDirection: 'desc',
  page: 1,
  pageSize: 8,
}

const SORT_FIELDS: HistorySortField[] = ['studentName', 'createdAt', 'level', 'score', 'confidence']
const LEVEL_FILTERS: HistoryLevelFilter[] = ['all', 'low', 'medium', 'high']

const ASCENDING_BY_DEFAULT: HistorySortField[] = ['studentName']

/** Lit l'état des filtres depuis les paramètres d'URL (valeurs invalides ignorées). */
function parseQuery(params: URLSearchParams): HistoryQuery {
  const level = params.get('level')
  const sortBy = params.get('sort')
  const sortDirection = params.get('dir')
  const page = Number.parseInt(params.get('page') ?? '1', 10)

  return {
    search: params.get('q') ?? '',
    level: LEVEL_FILTERS.includes(level as HistoryLevelFilter)
      ? (level as HistoryLevelFilter)
      : 'all',
    sortBy: SORT_FIELDS.includes(sortBy as HistorySortField)
      ? (sortBy as HistorySortField)
      : 'createdAt',
    sortDirection: sortDirection === 'asc' ? 'asc' : 'desc',
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize: INITIAL_QUERY.pageSize,
  }
}

/** Sérialise l'état en gardant l'URL lisible (valeurs par défaut omises). */
function serializeQuery(query: HistoryQuery): string {
  const params = new URLSearchParams()
  if (query.search !== '') params.set('q', query.search)
  if (query.level !== INITIAL_QUERY.level) params.set('level', query.level)
  if (query.sortBy !== INITIAL_QUERY.sortBy) params.set('sort', query.sortBy)
  if (query.sortDirection !== INITIAL_QUERY.sortDirection) params.set('dir', query.sortDirection)
  if (query.page !== INITIAL_QUERY.page) params.set('page', String(query.page))
  return params.toString()
}

export function useHistory() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [query, setQuery] = useState<HistoryQuery>(() =>
    parseQuery(new URLSearchParams(searchParams.toString())),
  )
  const queryRef = useRef(query)
  queryRef.current = query

  const debouncedSearch = useDebouncedValue(query.search, 320)

  const effectiveQuery = useMemo<HistoryQuery>(
    () => ({ ...query, search: debouncedSearch }),
    [query, debouncedSearch],
  )

  // État -> URL : permet d'actualiser la page ou de partager un lien filtré.
  useEffect(() => {
    const next = serializeQuery(query)
    const current = typeof window === 'undefined' ? '' : window.location.search.replace(/^\?/, '')
    if (next !== current) {
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false })
    }
  }, [query, pathname, router])

  // URL -> état : navigation précédente/suivante ou lien externe vers l'historique.
  useEffect(() => {
    const incoming = searchParams.toString()
    if (incoming === serializeQuery(queryRef.current)) return
    setQuery(parseQuery(new URLSearchParams(incoming)))
  }, [searchParams])

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ['history', effectiveQuery],
    ([, currentQuery]) => listHistory(currentQuery as HistoryQuery),
  )

  // Le service peut ramener la page demandée dans les bornes (page hors limites).
  useEffect(() => {
    if (data && data.page !== queryRef.current.page) {
      setQuery((current) => ({ ...current, page: data.page }))
    }
  }, [data])

  const setSearch = useCallback((search: string) => {
    setQuery((current) => ({ ...current, search, page: 1 }))
  }, [])

  const setLevel = useCallback((level: HistoryLevelFilter) => {
    setQuery((current) => ({ ...current, level, page: 1 }))
  }, [])

  const setPage = useCallback((page: number) => {
    setQuery((current) => ({ ...current, page }))
  }, [])

  const toggleSort = useCallback((field: HistorySortField) => {
    setQuery((current) => {
      if (current.sortBy === field) {
        return {
          ...current,
          sortDirection: current.sortDirection === 'asc' ? 'desc' : 'asc',
          page: 1,
        }
      }
      return {
        ...current,
        sortBy: field,
        sortDirection: ASCENDING_BY_DEFAULT.includes(field) ? 'asc' : 'desc',
        page: 1,
      }
    })
  }, [])

  const resetFilters = useCallback(() => {
    setQuery((current) => ({ ...INITIAL_QUERY, pageSize: current.pageSize }))
  }, [])

  return {
    query,
    result: data,
    rows: data?.items ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? query.page,
    totalPages: data?.totalPages ?? 1,
    isLoading,
    isValidating,
    error: error as Error | undefined,
    retry: () => void mutate(),
    setSearch,
    setLevel,
    setPage,
    toggleSort,
    resetFilters,
  }
}
