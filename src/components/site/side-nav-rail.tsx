'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { navItems } from '@/lib/portfolio-data'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { cn } from '@/lib/utils'

/**
 * Fixed vertical dot navigation rail on the right edge (desktop only).
 * Shows a dot per section; active dot is elongated & primary-colored.
 * Hovering a dot reveals the section label tooltip.
 * Clicking scrolls smoothly to the section.
 */
export function SideNavRail() {
  const [hovered, setHovered] = React.useState<string | null>(null)
  const sectionIds = React.useMemo(() => navItems.map((n) => n.href.replace('#', '')), [])
  const activeId = useScrollSpy(sectionIds, 80)

  const handleClick = (href: string) => {
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Điều hướng nhanh"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {navItems.map((item) => {
        const id = item.href.replace('#', '')
        const isActive = activeId === id
        const isHovered = hovered === id
        return (
          <button
            key={item.href}
            onClick={() => handleClick(item.href)}
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(id)}
            onBlur={() => setHovered(null)}
            aria-label={item.label}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5"
          >
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-md border border-border/60 bg-popover/95 px-2.5 py-1 text-xs font-medium text-foreground shadow-md backdrop-blur"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            <span
              className={cn(
                'relative flex h-2.5 w-2.5 items-center justify-center rounded-full transition-all duration-300',
                isActive
                  ? 'bg-primary'
                  : 'bg-muted-foreground/40 group-hover:bg-muted-foreground/70'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="rail-active"
                  className="absolute inset-0 rounded-full bg-primary/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
