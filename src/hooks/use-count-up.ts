'use client'

import * as React from 'react'

/**
 * Counts up to a target number when the element becomes visible.
 */
export function useCountUp(target: number, duration = 1800, start = true) {
  const [value, setValue] = React.useState(0)
  const ref = React.useRef<HTMLSpanElement>(null)
  const startedRef = React.useRef(false)

  React.useEffect(() => {
    if (!start || !ref.current) return
    const node = ref.current

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const tick = (now: number) => {
              const progress = Math.min((now - startTime) / duration, 1)
              // easeOutExpo
              const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
              setValue(Math.round(eased * target))
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration, start])

  return { value, ref }
}
