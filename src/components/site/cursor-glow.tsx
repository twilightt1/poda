'use client'

import * as React from 'react'

/**
 * Global cursor-following radial glow.
 * Desktop only (pointer: fine). Renders a fixed, pointer-events-none div
 * that smoothly follows the mouse with a soft emerald radial gradient.
 * Respects prefers-reduced-motion (disables movement).
 */
export function CursorGlow() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = React.useState(false)
  const target = React.useRef({ x: 0, y: 0 })
  const current = React.useRef({ x: 0, y: 0 })
  const raf = React.useRef<number | null>(null)

  React.useEffect(() => {
    // Only enable on devices with a fine pointer (desktop)
    const mq = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!mq.matches || reduce.matches) return
    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const loop = () => {
      // Ease towards target for smooth trailing
      current.current.x += (target.current.x - current.current.x) * 0.12
      current.current.y += (target.current.y - current.current.y) * 0.12
      if (ref.current) {
        ref.current.style.transform = `translate3d(${current.current.x - 250}px, ${current.current.y - 250}px, 0)`
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[500px] w-[500px] rounded-full opacity-50 mix-blend-screen will-change-transform"
      style={{
        background:
          'radial-gradient(circle, oklch(0.72 0.14 162 / 0.18) 0%, oklch(0.7 0.11 200 / 0.08) 35%, transparent 65%)',
      }}
    />
  )
}
