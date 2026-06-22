'use client'

import * as React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ChevronUp } from 'lucide-react'

import { navItems } from '@/lib/portfolio-data'
import { useScrollSpy } from '@/hooks/use-scroll-spy'

/**
 * Circular reading-progress ring fixed at bottom-left (desktop).
 * Shows overall scroll % as a filling arc + active section index in center.
 * Click scrolls to top.
 */
export function ReadingProgress() {
  const [mounted, setMounted] = React.useState(false)
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })
  const sectionIds = React.useMemo(() => navItems.map((n) => n.href.replace('#', '')), [])
  const activeId = useScrollSpy(sectionIds, 80)
  const activeIndex = Math.max(0, sectionIds.indexOf(activeId))

  React.useEffect(() => setMounted(true), [])

  const size = 52
  const stroke = 4
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r

  if (!mounted) return null

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Tiến độ đọc — về đầu trang"
      className="group fixed bottom-6 left-6 z-40 hidden items-center justify-center rounded-full border border-border/60 bg-card/70 backdrop-blur-md transition-colors hover:border-primary/50 hover:shadow-lg sm:flex"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ pathLength: smooth }}
        />
      </svg>
      <span className="relative flex flex-col items-center leading-none">
        <ChevronUp className="h-3.5 w-3.5 text-primary transition-transform group-hover:-translate-y-0.5" />
        <span className="mt-0.5 text-[9px] font-semibold tabular-nums text-muted-foreground">
          {activeIndex + 1}/{sectionIds.length}
        </span>
      </span>
    </motion.button>
  )
}
