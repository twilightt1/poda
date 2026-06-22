'use client'

import * as React from 'react'

/**
 * Tracks which section is currently in view based on IntersectionObserver.
 * Returns the id of the active section.
 */
export function useScrollSpy(ids: string[], offset = 0) {
  const [activeId, setActiveId] = React.useState<string>(ids[0] ?? '')

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: `-${offset}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids, offset])

  return activeId
}
