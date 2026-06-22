'use client'

import * as React from 'react'

/**
 * Magnetic hover effect: the element translates slightly towards the cursor
 * while hovered, and springs back on leave. Desktop only (pointer: fine),
 * respects prefers-reduced-motion.
 *
 * Usage:
 *   const ref = useMagnetic<HTMLButtonElement>({ strength: 0.35, radius: 80 })
 *   <button ref={ref} ...>...</button>
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(
  options: { strength?: number; radius?: number } = {}
) {
  const { strength = 0.3, radius = 100 } = options
  const ref = React.useRef<T>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const mq = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!mq.matches || reduce.matches) return

    let raf = 0
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      if (dist > radius) {
        el.style.transform = 'translate3d(0,0,0)'
        return
      }
      const tx = dx * strength
      const ty = dy * strength
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      })
    }
    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf)
      el.style.transform = 'translate3d(0,0,0)'
    }

    el.style.transition = 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'
    el.style.willChange = 'transform'
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [strength, radius])

  return ref
}
