let transitionTimeout: ReturnType<typeof setTimeout> | undefined

/**
 * Applique un changement de thème avec une transition courte (≈ 250 ms)
 * limitée aux couleurs de fond, bordures et textes, puis retire la classe.
 */
export function runWithThemeTransition(apply: () => void) {
  if (typeof document === 'undefined') {
    apply()
    return
  }

  const root = document.documentElement
  root.classList.add('theme-transition')

  if (transitionTimeout) clearTimeout(transitionTimeout)
  apply()

  transitionTimeout = setTimeout(() => {
    root.classList.remove('theme-transition')
    transitionTimeout = undefined
  }, 250)
}
