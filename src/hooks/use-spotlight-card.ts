'use client'

import * as React from 'react'

/**
 * Attach to any element with the `.card-spotlight` class to track the local
 * mouse position via CSS custom properties (`--mouse-x`, `--mouse-y`).
 * The card then renders a soft radial spotlight at the cursor position.
 *
 * Desktop-only (pointer: fine) — touch devices ignore the effect.
 * Respects prefers-reduced-motion (no-op).
 */
export function useSpotlightCard<T extends HTMLElement = HTMLDivElement>() {
  const ref = React.useRef<T | null>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof window === 'undefined') return
    const mql = window.matchMedia('(pointer: fine)')
    if (!mql.matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let raf = 0
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (raf) return
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mouse-x', `${x}px`)
        el.style.setProperty('--mouse-y', `${y}px`)
        raf = 0
      })
    }
    el.addEventListener('mousemove', onMove)
    return () => {
      el.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}
