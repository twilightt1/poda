'use client'

import * as React from 'react'
import { motion, useInView } from 'framer-motion'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'
import {
  BarChart3,
  PieChart as PieChartIcon,
  Database,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react'

import { skillCategories, competencyRadar } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { TechMarquee } from '@/components/site/tech-marquee'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const categoryIcons: Record<string, LucideIcon> = {
  'bar-chart-3': BarChart3,
  'pie-chart': PieChartIcon,
  database: Database,
  lightbulb: Lightbulb,
}

function SkillBar({
  name,
  level,
  delay,
  color = 'var(--chart-1)',
}: {
  name: string
  level: number
  delay: number
  color?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs font-semibold tabular-nums text-muted-foreground">
          {level}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="relative h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, var(--chart-2))`,
          }}
        >
          <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity hover:opacity-100" />
        </motion.div>
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Kỹ năng"
          title={
            <>
              Bộ công cụ & <span className="text-gradient">năng lực</span>
            </>
          }
          description="Từ trích xuất dữ liệu đến trình bày insight — tôi làm chủ toàn bộ chuỗi giá trị phân tích dữ liệu."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          {/* Category cards with skill bars */}
          <div className="grid gap-5 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => {
              const Icon = categoryIcons[cat.icon] ?? BarChart3
              const color = `var(--chart-${(idx % 5) + 1})`
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <Card className="group h-full border-border/60 transition-all hover:border-primary/40 hover:shadow-lg card-hover-lift glass">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: `color-mix(in oklch, ${color} 14%, transparent)`, color }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold leading-tight">{cat.title}</h3>
                          <p className="mt-0.5 text-xs text-muted-foreground">{cat.description}</p>
                        </div>
                      </div>
                      <div className="mt-4 space-y-3.5">
                        {cat.skills.map((s, i) => (
                          <SkillBar
                            key={s.name}
                            name={s.name}
                            level={s.level}
                            delay={i * 0.08}
                            color={color}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Radar chart card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <Card className="overflow-hidden border-border/60 border-glow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold">Hồ sơ năng lực</h3>
                    <p className="text-xs text-muted-foreground">
                      Đánh giá theo 6 chiều cốt lõi
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                    Cao cấp
                  </span>
                </div>

                <div className="mt-2 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={competencyRadar} outerRadius="72%">
                      <PolarGrid stroke="var(--border)" />
                      <PolarAngleAxis
                        dataKey="area"
                        tick={{ fill: 'var(--muted-foreground)', fontSize: 12, fontWeight: 500 }}
                      />
                      <PolarRadiusAxis
                        domain={[0, 100]}
                        tick={false}
                        axisLine={false}
                      />
                      <Radar
                        dataKey="value"
                        stroke="var(--chart-1)"
                        strokeWidth={2}
                        fill="var(--chart-1)"
                        fillOpacity={0.35}
                        isAnimationActive
                        animationDuration={1200}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2 border-t border-border/60 pt-4">
                  <div className="text-center">
                    <p className="text-xl font-bold tabular-nums">6</p>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      Lĩnh vực
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold tabular-nums">88%</p>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      Trung bình
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold tabular-nums text-primary">95%</p>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      Mạnh nhất
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tech badges */}
            <Card className="mt-5 border-border/60 gradient-border">
              <CardContent className="p-5">
                <h3 className="text-sm font-semibold">Tech stack yêu thích</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'SQL', 'Python', 'Pandas', 'BigQuery', 'Snowflake', 'dbt',
                    'Power BI', 'Tableau', 'Looker', 'Airflow', 'Git', 'Jupyter',
                    'scikit-learn', 'Excel', 'R', 'Figma',
                  ].map((tech, i) => (
                    <span
                      key={tech}
                      className={cn(
                        'rounded-md border border-border/60 bg-background/60 px-2.5 py-1',
                        'text-xs font-medium text-foreground/80 transition-all hover:border-primary/40 hover:text-primary hover:shadow-sm',
                        'hover:-translate-y-0.5'
                      )}
                      style={{ transitionDelay: `${i * 15}ms` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Tech stack marquee */}
        <div className="mt-16">
          <SectionHeader
            eyebrow="Công cụ"
            title={
              <>
                Công cụ tôi sử dụng <span className="text-gradient">hàng ngày</span>
              </>
            }
            align="center"
          />

          <div className="relative mt-8 rounded-2xl border border-border/60 bg-dots py-8">
            <div className="space-y-4">
              <TechMarquee
                items={['SQL', 'Python', 'Pandas', 'BigQuery', 'Snowflake', 'dbt', 'Power BI']}
                speed={30}
                direction="left"
              />
              <TechMarquee
                items={['Tableau', 'Looker', 'Airflow', 'Git', 'Jupyter', 'scikit-learn', 'Excel', 'R', 'Figma']}
                speed={35}
                direction="right"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
