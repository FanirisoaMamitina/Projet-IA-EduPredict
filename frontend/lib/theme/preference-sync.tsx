'use client'

import { useEffect } from 'react'
import { applyReducedMotion, readPreferences } from '@/lib/theme/preferences-storage'

export function PreferenceSync() {
  useEffect(() => {
    applyReducedMotion(readPreferences().reducedMotion)
  }, [])

  return null
}
