'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

import { testimonials } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const AUTO_ADVANCE_MS = 6000

export function TestimonialsSection() {
  const [active, setActive] = React.useState(0)
  const [direction, setDirection] = React.useState<1 | -1>(1)
  const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  const total = testimonials.length

  const goTo = React.useCallback(
    (index: number) => {
      const next = ((index % total) + total) % total
      setDirection(next > active ? 1 : -1)
      setActive(next)
    },
    [active, total]
  )

  const next = React.useCallback(() => {
    setDirection(1)
    setActive((prev) => (prev + 1) % total)
  }, [total])

  const prev = React.useCallback(() => {
    setDirection(-1)
    setActive((p) => (p - 1 + total) % total)
  }, [total])

  // Auto-advance with cleanup
  React.useEffect(() => {
    timerRef.current = setInterval(() => {
      setDirection(1)
      setActive((p) => (p + 1) % total)
    }, AUTO_ADVANCE_MS)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [total])

  // Pause on hover
  const pause = React.useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])
  const resume = React.useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      setDirection(1)
      setActive((p) => (p + 1) % total)
    }, AUTO_ADVANCE_MS)
  }, [total])

  const current = testimonials[active]

  return (
    <section id="testimonials" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-mesh opacity-40" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 scroll-parallax-slow"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--chart-2) 18%, transparent), transparent 70%)',
        }}
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal-up">
          <SectionHeader
            eyebrow="Đánh giá"
            title={
              <>
                Khách hàng & đồng nghiệp{' '}
                <span className="text-gradient">nói gì</span>
              </>
            }
            description="Những chia sẻ từ lãnh đạo và đối tác — minh chứng cho giá trị tôi mang lại qua từng dự án phân tích dữ liệu."
          />
        </div>

        <div
          className="relative mx-auto mt-12 max-w-3xl scroll-reveal-scale"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
        >
          {/* Decorative floating quote icons in background */}
          <Quote
            className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 text-primary/5 scroll-parallax-fast"
            aria-hidden
          />
          <Quote
            className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rotate-180 text-primary/5 scroll-parallax-fast"
            aria-hidden
          />

          <Card className="overflow-hidden border-border/60 glass shadow-glow-lg border-glow">
            <CardContent className="relative p-6 sm:p-10">
              {/* Big quote mark */}
              <Quote
                className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-primary/10 sm:h-20 sm:w-20"
                aria-hidden
              />

              {/* Top scan-line accent */}
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
                aria-hidden
              />

              <div
                className="relative min-h-[200px] sm:min-h-[220px]"
                role="region"
                aria-roledescription="carousel"
                aria-label="Đánh giá từ khách hàng và đồng nghiệp"
              >
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.figure
                    key={current.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -40 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="flex flex-col items-center text-center"
                  >
                    <blockquote className="text-pretty text-lg leading-relaxed text-foreground/90 sm:text-xl">
                      <span className="text-2xl text-primary">“</span>
                      {current.quote}
                      <span className="text-2xl text-primary">”</span>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-md ring-2 ring-background glow-ring"
                        style={{
                          background: `linear-gradient(135deg, ${current.accent}, var(--chart-2))`,
                        }}
                        aria-hidden
                      >
                        {current.initials}
                      </span>
                      <div className="text-left">
                        <p className="text-sm font-semibold leading-tight">
                          {current.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {current.role} · {current.company}
                        </p>
                      </div>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded-full border-border/60 hover:border-primary/40 hover:bg-primary/5"
                  aria-label="Đánh giá trước"
                  onClick={prev}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {/* Dot indicators */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Chọn đánh giá">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={i === active}
                      aria-label={`Đến đánh giá ${i + 1}`}
                      onClick={() => goTo(i)}
                      className={cn(
                        'h-2 rounded-full transition-all duration-300',
                        i === active
                          ? 'w-6 bg-primary shadow-[0_0_8px_0] shadow-primary/50'
                          : 'w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70 hover:scale-125'
                      )}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded-full border-border/60 hover:border-primary/40 hover:bg-primary/5"
                  aria-label="Đánh giá tiếp theo"
                  onClick={next}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Counter badge — pill style */}
          <div className="hover-inset-glow mx-auto mt-4 flex w-fit items-center justify-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-xs text-muted-foreground tabular-fade">
            <span className="font-semibold text-foreground tabular-nums">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="opacity-40">/</span>
            <span className="tabular-nums">{String(total).padStart(2, '0')}</span>
            <span className="ml-1">đánh giá</span>
            {/* Auto-advance progress indicator dot */}
            <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse-slow rounded-full bg-primary" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
