'use client'

import * as React from 'react'
import { Code } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TechMarqueeProps {
  items: string[]
  speed?: number
  direction?: 'left' | 'right'
  className?: string
}

export function TechMarquee({
  items,
  speed = 30,
  direction = 'left',
  className,
}: TechMarqueeProps) {
  // Duplicate items for seamless infinite scroll
  const duplicated = [...items, ...items]

  const isReverse = direction === 'right'

  return (
    <div
      className={cn('group relative overflow-hidden', className)}
      aria-hidden="true"
    >
      {/* Left fade mask */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      {/* Right fade mask */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />

      <div
        className={cn(
          'flex w-max gap-3',
          'animate-marquee',
          isReverse && '[animation-direction:reverse]',
          'group-hover:[animation-play-state:paused]'
        )}
        style={{ animationDuration: `${speed}s` }}
      >
        {duplicated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={cn(
              'inline-flex items-center gap-1.5 whitespace-nowrap',
              'rounded-full border border-border/60 bg-card/60 px-3.5 py-1.5',
              'text-sm font-medium text-foreground/80 backdrop-blur',
              'transition-colors hover:border-primary/40 hover:text-primary'
            )}
          >
            <Code className="h-3.5 w-3.5 text-primary/70" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
