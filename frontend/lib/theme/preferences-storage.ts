export interface DisplayPreferences {
  reducedMotion: boolean
}

const PREFERENCES_KEY = 'edupredict:preferences:v1'
const DEFAULT_PREFERENCES: DisplayPreferences = { reducedMotion: false }

export function readPreferences(): DisplayPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES
  try {
    const raw = window.localStorage.getItem(PREFERENCES_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed = JSON.parse(raw) as Partial<DisplayPreferences>
    return { reducedMotion: Boolean(parsed.reducedMotion) }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function writePreferences(preferences: DisplayPreferences) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
  } catch {
    // préférence non persistée : l'interface reste fonctionnelle
  }
}

export function applyReducedMotion(reduced: boolean) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (reduced) root.setAttribute('data-reduced-motion', 'true')
  else root.removeAttribute('data-reduced-motion')
}
