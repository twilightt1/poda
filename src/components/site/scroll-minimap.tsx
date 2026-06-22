'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { navItems } from '@/lib/portfolio-data'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { cn } from '@/lib/utils'

/**
 * Vertical mini-map of all sections, fixed at the LEFT edge (lg+).
 * Each section = a segment bar; active segment is taller + primary-colored.
 * Hover shows a tooltip label; click scrolls to the section.
 * (Sits on the left; SideNavRail is on the right at xl+ — no conflict.)
 */
export function ScrollMiniMap() {
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [mounted, setMounted] = React.useState(false)
  const sectionIds = React.useMemo(() => navItems.map((n) => n.href.replace('#', '')), [])
  const activeId = useScrollSpy(sectionIds, 80)

  React.useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Bản đồ trang"
      className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-1.5 lg:flex"
    >
      {navItems.map((item) => {
        const id = item.href.replace('#', '')
        const isActive = activeId === id
        const isHovered = hovered === id
        return (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(id)}
            onBlur={() => setHovered(null)}
            aria-label={item.label}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center gap-2"
          >
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-md border border-border/60 bg-popover/95 px-2 py-0.5 text-[10px] font-medium text-foreground shadow-md backdrop-blur"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            <motion.span
              layout
              animate={{
                height: isActive ? 28 : 12,
                backgroundColor: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                opacity: isActive ? 1 : 0.3,
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className={cn(
                'block w-1 rounded-full',
                isActive && 'shadow-[0_0_8px_var(--primary)]'
              )}
            />
          </button>
        )
      })}
    </nav>
  )
}
