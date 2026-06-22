'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, CheckCircle2, Calendar, Building2, TrendingUp } from 'lucide-react'

import { experiences } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-dots opacity-60" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-radial-fade opacity-50" aria-hidden />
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

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Vertical line — animated gradient */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-chart-2 to-transparent sm:left-1/2"
            aria-hidden
          />
          {/* Animated glowing dot on the line */}
          <div
            className="absolute left-4 top-2 -z-10 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-glow-lg animate-pulse-slow sm:left-1/2"
            aria-hidden
          />

          <ol className="space-y-10">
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
                {/* Node dot — bigger, with glow ring */}
                <span
                  className="group/node absolute left-[9px] top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md transition-all duration-300 hover:scale-110 sm:left-1/2 sm:-translate-x-1/2"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  {/* Pulse ring on hover */}
                  <span className="absolute inset-0 -z-10 rounded-full bg-primary opacity-0 transition-opacity duration-300 group-hover/node:opacity-30 group-hover/node:scale-150" aria-hidden />
                </span>

                <Card className="group/exp relative border-border/60 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl card-hover-lift glass overflow-hidden">
                  {/* Side accent bar that grows on hover */}
                  <div
                    className={`absolute inset-y-0 ${i % 2 === 0 ? 'right-0' : 'left-0'} w-0.5 origin-${
                      i % 2 === 0 ? 'right' : 'left'
                    } scale-y-0 bg-gradient-to-b from-primary via-chart-2 to-chart-3 transition-transform duration-300 group-hover/exp:scale-y-100`}
                    aria-hidden
                  />
                  <CardContent className="relative p-6">
                    {/* Header: period + location badges */}
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        i % 2 === 0 ? 'sm:justify-end' : ''
                      }`}
                    >
                      <Badge variant="secondary" className="gap-1.5 border-0 bg-primary/12 font-semibold text-primary hover-soft-ring">
                        <Calendar className="h-3 w-3" />
                        {exp.period}
                      </Badge>
                      <Badge variant="outline" className="gap-1.5 border-border/60">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </Badge>
                    </div>

                    {/* Role — bolder, larger */}
                    <h3 className="mt-3 text-xl font-bold tracking-tight leading-tight hover-shimmer-underline">
                      {exp.role}
                    </h3>

                    {/* Company — with icon, accent color */}
                    <p className={`mt-1.5 flex items-center gap-1.5 text-sm font-bold text-primary ${i % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                      <Building2 className="h-4 w-4 shrink-0" />
                      {exp.company}
                    </p>

                    {/* Description */}
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>

                    {/* Achievements — with hover scale on check icon */}
                    <ul
                      className={`mt-4 space-y-2 ${
                        i % 2 === 0 ? 'sm:flex sm:flex-col sm:items-end' : ''
                      }`}
                    >
                      {exp.achievements.map((a) => (
                        <li
                          key={a}
                          className={`group/ach flex items-start gap-2 text-sm text-foreground/85 ${
                            i % 2 === 0 ? 'sm:flex-row-reverse sm:text-right' : ''
                          }`}
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover/ach:scale-125" />
                          <span className="font-medium">{a}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack — with hover color change */}
                    <div
                      className={`mt-5 flex flex-wrap gap-1.5 border-t border-border/40 pt-3 ${
                        i % 2 === 0 ? 'sm:justify-end' : ''
                      }`}
                    >
                      <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground ${i % 2 === 0 ? 'sm:order-2' : ''}`}>
                        <TrendingUp className="h-3 w-3" />
                        Stack
                      </span>
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-border/60 bg-background/50 px-2 py-1 text-[11px] font-medium text-foreground/75 transition-all hover:border-primary/40 hover:bg-primary/8 hover:text-primary hover:scale-105"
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

          {/* Footer callout — journey summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="mt-12 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 bg-gradient-to-br from-accent/40 to-transparent p-5 text-center"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <TrendingUp className="h-5 w-5" />
            </span>
            <div className="text-left">
              <p className="text-sm font-bold">6+ năm · 3 công ty · 48+ dự án</p>
              <p className="text-xs text-muted-foreground">Hành trình vẫn tiếp tục — luôn sẵn sàng cho thử thách mới</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
