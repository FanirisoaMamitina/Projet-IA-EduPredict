import {
  applyReducedMotion,
  readPreferences,
  writePreferences,
} from '@/lib/theme/preferences-storage'
import type { DisplayPreferences } from '@/features/settings/types/settings.types'

export function getDisplayPreferences(): DisplayPreferences {
  return readPreferences()
}

export function updateDisplayPreferences(next: DisplayPreferences) {
  writePreferences(next)
  applyReducedMotion(next.reducedMotion)
}
