'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  baseOpacity: number
  phase: number
  swaySpeed: number
  swayAmplitude: number
}

const PARTICLE_COUNT = 40
const CONNECT_DISTANCE = 120
const CONNECT_OPACITY = 0.06

export function AnimatedParticles({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const particlesRef = React.useRef<Particle[]>([])
  const rafRef = React.useRef<number>(0)
  const [isVisible, setIsVisible] = React.useState(true)

  // Check for reduced motion and pointer:fine (desktop)
  React.useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      setIsVisible(mql.matches && !prefersReduced.matches)
    }

    update()
    mql.addEventListener('change', update)
    prefersReduced.addEventListener('change', update)

    return () => {
      mql.removeEventListener('change', update)
      prefersReduced.removeEventListener('change', update)
    }
  }, [])

  // Initialize particles
  React.useEffect(() => {
    if (!isVisible) return

    const canvas = canvasRef.current
    if (!canvas) return

    const width = canvas.parentElement?.clientWidth ?? window.innerWidth
    const height = canvas.parentElement?.clientHeight ?? window.innerHeight

    canvas.width = width
    canvas.height = height

    const particles: Particle[] = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const baseOpacity = 0.15 + Math.random() * 0.3
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -(0.15 + Math.random() * 0.25),
        radius: 2 + Math.random() * 2,
        opacity: baseOpacity,
        baseOpacity,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.005 + Math.random() * 0.01,
        swayAmplitude: 0.3 + Math.random() * 0.5,
      })
    }
    particlesRef.current = particles
  }, [isVisible])

  // Animation loop
  React.useEffect(() => {
    if (!isVisible) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let time = 0

    const animate = () => {
      const { width, height } = canvas
      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      time += 1

      // Update positions
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase + time * p.swaySpeed) * p.swayAmplitude * 0.1
        p.y += p.vy

        // Fade near edges
        const edgeFadeTop = Math.min(1, p.y / 60)
        const edgeFadeBottom = Math.min(1, (height - p.y) / 60)
        p.opacity = p.baseOpacity * edgeFadeTop * edgeFadeBottom

        // Wrap around
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
      }

      // Draw connecting lines
      const computedStyle = getComputedStyle(document.documentElement)
      const primaryColor = computedStyle.getPropertyValue('--primary').trim()

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECT_DISTANCE) {
            const lineOpacity = CONNECT_OPACITY * (1 - dist / CONNECT_DISTANCE)
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `oklch(from ${primaryColor} l c h / ${lineOpacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        if (p.opacity <= 0) continue
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `oklch(from ${primaryColor} l c h / ${p.opacity})`
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [isVisible])

  // Handle resize
  React.useEffect(() => {
    if (!isVisible) return

    const canvas = canvasRef.current
    if (!canvas) return

    const handleResize = () => {
      const width = canvas.parentElement?.clientWidth ?? window.innerWidth
      const height = canvas.parentElement?.clientHeight ?? window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    const observer = new ResizeObserver(handleResize)
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement)
    }

    return () => observer.disconnect()
  }, [isVisible])

  if (!isVisible) return null

  return (
    <canvas
      ref={canvasRef}
      className={cn('absolute inset-0 -z-[5] pointer-events-none', className)}
      aria-hidden="true"
    />
  )
}
