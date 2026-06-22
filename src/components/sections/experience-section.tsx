'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, CheckCircle2, Calendar } from 'lucide-react'

import { experiences } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-dots opacity-60" aria-hidden />
      <div
        className="absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-chart-1/8 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Kinh nghiệm"
          title={
            <>
              Hành trình <span className="text-gradient">phát triển sự nghiệp</span>
            </>
          }
          description="Hơn 6 năm đi từ những báo cáo cơ bản đến kiến trúc dữ liệu cấp doanh nghiệp."
        />

        <div className="relative mx-auto mt-12 max-w-4xl">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-border to-transparent sm:left-1/2"
            aria-hidden
          />

          <ol className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.li
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative pl-12 sm:pl-0 ${
                  i % 2 === 0 ? 'sm:pr-[52%] sm:text-right' : 'sm:pl-[52%]'
                }`}
              >
                {/* Node dot */}
                <span
                  className={`absolute left-[9px] top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md sm:left-1/2 sm:-translate-x-1/2 ${
                    i % 2 === 0 ? 'sm:left-1/2' : 'sm:left-1/2'
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                <Card className="border-border/60 transition-all hover:border-primary/40 hover:shadow-lg card-hover-lift glass">
                  <CardContent className="p-5">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        i % 2 === 0 ? 'sm:justify-end' : ''
                      }`}
                    >
                      <Badge variant="secondary" className="gap-1">
                        <Calendar className="h-3 w-3" />
                        {exp.period}
                      </Badge>
                      <Badge variant="outline" className="gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </Badge>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-tight">{exp.role}</h3>
                    <p className="text-sm font-medium text-primary">{exp.company}</p>

                    <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>

                    <ul
                      className={`mt-3 space-y-1.5 ${
                        i % 2 === 0 ? 'sm:flex sm:flex-col sm:items-end' : ''
                      }`}
                    >
                      {exp.achievements.map((a) => (
                        <li
                          key={a}
                          className={`flex items-start gap-2 text-sm text-foreground/80 ${
                            i % 2 === 0 ? 'sm:flex-row-reverse sm:text-right' : ''
                          }`}
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`mt-3 flex flex-wrap gap-1.5 ${
                        i % 2 === 0 ? 'sm:justify-end' : ''
                      }`}
                    >
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-border/60 bg-background/50 px-2 py-0.5 text-[11px] font-medium text-foreground/70"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
