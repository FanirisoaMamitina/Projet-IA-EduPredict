'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  getDisplayPreferences,
  updateDisplayPreferences,
} from '@/features/settings/services/preferences.service'
import type { DisplayPreferences } from '@/features/settings/types/settings.types'

export function useAppearancePreferences() {
  const [preferences, setPreferences] = useState<DisplayPreferences>({ reducedMotion: false })

  useEffect(() => {
    setPreferences(getDisplayPreferences())
  }, [])

  const setReducedMotion = useCallback((reducedMotion: boolean) => {
    setPreferences((current) => {
      const next = { ...current, reducedMotion }
      updateDisplayPreferences(next)
      return next
    })
  }, [])

  return { preferences, setReducedMotion }
}
