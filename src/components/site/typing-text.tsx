'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TypingTextProps {
  texts: string[]
  speed?: number
  pauseDuration?: number
  className?: string
}

type Phase = 'typing' | 'pausing' | 'erasing'

export function TypingText({
  texts,
  speed = 60,
  pauseDuration = 2000,
  className,
}: TypingTextProps) {
  const [phase, setPhase] = React.useState<Phase>('typing')
  const [textIndex, setTextIndex] = React.useState(0)
  const [charIndex, setCharIndex] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  // Check prefers-reduced-motion
  React.useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mql.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  // If reduced motion, show the current full text rotating without typing effect
  React.useEffect(() => {
    if (!reducedMotion) return
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length)
    }, pauseDuration)
    return () => clearInterval(interval)
  }, [reducedMotion, texts.length, pauseDuration])

  // Typing / erasing / pausing state machine
  React.useEffect(() => {
    if (reducedMotion) return

    const currentText = texts[textIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (charIndex < currentText.length) {
        timeout = setTimeout(() => setCharIndex((c) => c + 1), speed)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseDuration)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('erasing'), speed)
    } else if (phase === 'erasing') {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex((c) => c - 1), speed * 0.6)
      } else {
        setTextIndex((prev) => (prev + 1) % texts.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [phase, charIndex, textIndex, texts, speed, pauseDuration, reducedMotion])

  const displayText = reducedMotion
    ? texts[textIndex]
    : texts[textIndex].slice(0, charIndex)

  return (
    <span className={cn('inline-flex items-center', className)}>
      <span>{displayText}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="ml-0.5 inline-block text-primary font-light"
        aria-hidden="true"
      >
        |
      </motion.span>
    </span>
  )
}
