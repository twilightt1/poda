'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Database,
  BarChart3,
  Rocket,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'

import { processSteps } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  database: Database,
  'bar-chart-3': BarChart3,
  rocket: Rocket,
}

export function ProcessSection() {
  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
      {/* Subtle background grid + radial glow */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 scroll-parallax-slow"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--chart-1) 18%, transparent), transparent 70%)',
        }}
        aria-hidden
      />
      {/* Decorative stripes accent in corner */}
      <div
        className="pointer-events-none absolute -right-12 top-12 -z-10 h-48 w-48 rounded-full bg-stripes opacity-30 scroll-parallax-fast"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal-up">
          <SectionHeader
            eyebrow="Quy trình làm việc"
            title={
              <>
                Cách tôi <span className="text-gradient">biến dữ liệu thành insight</span>
              </>
            }
            description="Một quy trình 4 bước rõ ràng, lặp đi lặp lại — từ khi tiếp nhận câu hỏi kinh doanh đến khi đo lường tác động thực tế."
          />
        </div>

        {/* Steps grid with horizontal dashed connector on md+ */}
        <div className="relative mt-14">
          {/* Connector line (desktop only) — animated scroll-progress bar */}
          <div
                       className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-primary to-transparent md:block scroll-progress-bar"
            aria-hidden
          />

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {processSteps.map((s, i) => {
              const Icon = iconMap[s.icon] ?? Search
              const isAlt = i % 2 === 1
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative ${isAlt ? 'scroll-reveal-left' : 'scroll-reveal-right'}`}
                >
                  <Card
                    className="group h-full border-border/60 bg-card/70 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow-lg card-hover-lift conic-accent"
                  >
                    <CardContent className="relative p-6">
                      {/* Top scan-line accent on hover */}
                      <div
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        aria-hidden
                      />

                      {/* Step number with gradient */}
                      <div className="flex items-center justify-between">
                        <span
                          className="animate-shimmer-text text-4xl font-extrabold tabular-nums leading-none"
                          aria-hidden
                        >
                          {s.step}
                        </span>
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                          style={{
                            backgroundColor: `color-mix(in oklch, ${s.accent} 14%, transparent)`,
                            color: s.accent,
                          }}
                        >
                          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                        </span>
                      </div>

                      {/* Connector arrow between cards (desktop) */}
                      {i < processSteps.length - 1 && (
                        <span
                          className="absolute -right-3 top-[3rem] hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card text-muted-foreground shadow-sm transition-all duration-300 hover:border-primary/40 hover:text-primary md:flex"
                          aria-hidden
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      )}

                      <h3 className="mt-5 text-base font-semibold leading-tight">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {s.description}
                      </p>

                      {/* Bottom progress accent line */}
                      <div
                        className="mt-4 h-0.5 w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary/60 to-primary/0 transition-transform duration-500 group-hover:scale-x-100"
                        aria-hidden
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Footer note: iterative loop — glassmorphic pill with hover-inset-glow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="hover-inset-glow mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 rounded-full border border-border/60 glass px-5 py-2.5 text-center text-xs text-muted-foreground shadow-sm sm:text-sm"
        >
          <Rocket className="h-4 w-4 animate-bounce-slow text-primary" aria-hidden />
          Quy trình <span className="font-medium text-foreground">lặp lại</span> — mỗi
          chu kỳ tinh chỉnh lại câu hỏi, dữ liệu và giả định dựa trên kết quả đo lường.
        </motion.div>
      </div>
    </section>
  )
}
