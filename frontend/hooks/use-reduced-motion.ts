'use client'

import { useEffect, useState } from 'react'

function readReducedMotion() {
  if (typeof window === 'undefined') return false
  return (
    document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Réagit à la préférence « Réduire les animations » (Paramètres) et à la
 * media query système, pour désactiver les animations des graphiques.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(readReducedMotion())

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(readReducedMotion())
    media.addEventListener('change', onChange)

    const observer = new MutationObserver(onChange)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    return () => {
      media.removeEventListener('change', onChange)
      observer.disconnect()
    }
  }, [])

  return reduced
}
