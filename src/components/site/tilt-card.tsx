'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  /** Max tilt angle in degrees (default 8) */
  tiltAmount?: number
}

export function TiltCard({ children, className, tiltAmount = 8 }: TiltCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const rafRef = React.useRef<number | null>(null)
  const [isEnabled, setIsEnabled] = React.useState(false)

  // Detect desktop + no reduced motion
  React.useEffect(() => {
    const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    setIsEnabled(motionOk && pointerFine)
  }, [])

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isEnabled || !cardRef.current) return

      // Throttle with rAF
      if (rafRef.current !== null) return

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null

        const card = cardRef.current
        if (!card) return

        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2

        // Normalized offset from center (-1 to 1)
        const percentX = (x - centerX) / centerX
        const percentY = (y - centerY) / centerY

        // rotateY follows X axis movement, rotateX follows Y axis movement (inverted)
        const rotateY = percentX * tiltAmount
        const rotateX = -percentY * tiltAmount

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

        // Update glare position
        const glare = card.querySelector<HTMLDivElement>('[data-tilt-glare]')
        if (glare) {
          const glareX = (x / rect.width) * 100
          const glareY = (y / rect.height) * 100
          glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
          glare.style.opacity = '1'
        }
      })
    },
    [isEnabled, tiltAmount]
  )

  const handleMouseLeave = React.useCallback(() => {
    if (!isEnabled || !cardRef.current) return

    const card = cardRef.current
    card.style.transition = 'transform 0.5s ease'
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'

    const glare = card.querySelector<HTMLDivElement>('[data-tilt-glare]')
    if (glare) {
      glare.style.transition = 'opacity 0.5s ease'
      glare.style.opacity = '0'
    }

    // Clear transition after animation completes so mousemove is smooth
    const onTransitionEnd = () => {
      card.style.transition = ''
      card.removeEventListener('transitionend', onTransitionEnd)
    }
    card.addEventListener('transitionend', onTransitionEnd)
  }, [isEnabled])

  const handleMouseEnter = React.useCallback(() => {
    if (!isEnabled || !cardRef.current) return

    // Remove any lingering transition from mouse leave
    cardRef.current.style.transition = ''

    const glare = cardRef.current.querySelector<HTMLDivElement>('[data-tilt-glare]')
    if (glare) {
      glare.style.transition = ''
    }
  }, [isEnabled])

  if (!isEnabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={cardRef}
      className={cn('relative', className)}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {children}
      {/* Glare / shine overlay */}
      <div
        data-tilt-glare
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay opacity-0"
        style={{ borderRadius: 'inherit' }}
      />
    </div>
  )
}
