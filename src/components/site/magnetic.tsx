'use client'

import * as React from 'react'
import { useMagnetic } from '@/hooks/use-magnetic'

/**
 * Wraps children in a span that gets the magnetic hover effect.
 * Use around Button/Button-asChild anchors for a premium feel.
 * Desktop only, respects prefers-reduced-motion (handled in hook).
 */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const ref = useMagnetic<HTMLSpanElement>({ strength })
  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  )
}
