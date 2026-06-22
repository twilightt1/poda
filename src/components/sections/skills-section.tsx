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
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

import { skillCategories, competencyRadar } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { TechMarquee } from '@/components/site/tech-marquee'
import { useSpotlightCard } from '@/hooks/use-spotlight-card'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const categoryIcons: Record<string, LucideIcon> = {
  'bar-chart-3': BarChart3,
  'pie-chart': PieChartIcon,
  database: Database,
  lightbulb: Lightbulb,
}

type SkillCategory = (typeof skillCategories)[number]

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
    <div ref={ref} className="group/skill">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium transition-colors group-hover/skill:text-primary">
          {name}
        </span>
        <span className="text-xs font-bold tabular-nums-tight text-muted-foreground transition-colors group-hover/skill:text-primary">
          {level}%
        </span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="relative h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, var(--chart-2))`,
          }}
        >
          {/* Shimmer overlay that animates across on hover */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover/skill:animate-pulse group-hover/skill:opacity-100" />
          {/* Glow tip at the end of the bar */}
          <span
            className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full opacity-0 shadow-md transition-opacity duration-300 group-hover/skill:opacity-100"
            style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
          />
        </motion.div>
      </div>
    </div>
  )
}

/**
 * Single skill category card with mouse-follow spotlight.
 * Extracted into its own component so the useSpotlightCard hook is
 * called at the top level (not inside a .map callback).
 */
function SkillCategoryCard({
  category,
  index,
}: {
  category: SkillCategory
  index: number
}) {
  const Icon = categoryIcons[category.icon] ?? BarChart3
  const color = `var(--chart-${(index % 5) + 1})`
  const spotRef = useSpotlightCard<HTMLDivElement>()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <div ref={spotRef} className="card-spotlight h-full">
        <Card className="group relative h-full overflow-hidden border-border/60 transition-all hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-2xl card-hover-lift glass">
          <CardContent className="p-6">
            {/* Top accent line that grows on hover */}
            <span
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
            />
            <div className="flex items-start gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ backgroundColor: `color-mix(in oklch, ${color} 14%, transparent)`, color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-primary">
                  {category.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {category.description}
                </p>
              </div>
              {/* Skill count badge */}
              <span
                className="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold tabular-nums-tight transition-colors group-hover:border-primary/40 group-hover:text-primary"
                style={{
                  borderColor: `color-mix(in oklch, ${color} 30%, transparent)`,
                  color,
                }}
              >
                {category.skills.length} kỹ năng
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {category.skills.map((s, i) => (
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
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  const radarRef = useSpotlightCard<HTMLDivElement>()
  const techRef = useSpotlightCard<HTMLDivElement>()

  return (
    <section id="skills" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden />
      <div
        className="absolute inset-x-0 top-1/4 -z-10 h-72 bg-radial-fade opacity-40"
        aria-hidden
      />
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

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          {/* Category cards with skill bars */}
          <div className="grid gap-6 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <SkillCategoryCard key={cat.title} category={cat} index={idx} />
            ))}
          </div>

          {/* Radar chart card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div ref={radarRef} className="card-spotlight">
              <Card className="group overflow-hidden border-border/60 transition-all hover:border-primary/40 hover:shadow-2xl border-glow glass">
                <CardContent className="p-6">
                  {/* Scan line accent on top */}
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary transition-all group-hover:scale-110">
                        <TrendingUp className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold tracking-tight">
                          Hồ sơ năng lực
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Đánh giá theo 6 chiều cốt lõi
                        </p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary transition-all group-hover:bg-primary/15">
                      <Sparkles className="h-3 w-3" />
                      Cao cấp
                    </span>
                  </div>

                  <div className="relative mt-3 h-64 w-full rounded-xl bg-gradient-to-br from-background/60 to-background/20">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={competencyRadar} outerRadius="72%">
                        <PolarGrid stroke="var(--border)" />
                        <PolarAngleAxis
                          dataKey="area"
                          tick={{
                            fill: 'var(--muted-foreground)',
                            fontSize: 12,
                            fontWeight: 500,
                          }}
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

                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-primary/5 p-3 transition-colors group-hover:bg-primary/8">
                    <div className="text-center">
                      <p className="text-xl font-bold tabular-nums-tight">6</p>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                        Lĩnh vực
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold tabular-nums-tight">88%</p>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                        Trung bình
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold tabular-nums-tight text-primary">
                        95%
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                        Mạnh nhất
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tech badges */}
            <div ref={techRef} className="card-spotlight mt-5">
              <Card className="group border-border/60 transition-all hover:border-primary/40 hover:shadow-xl glass">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary transition-transform group-hover:scale-110">
                        <Database className="h-3.5 w-3.5" />
                      </span>
                      Tech stack yêu thích
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      16 công cụ
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      'SQL',
                      'Python',
                      'Pandas',
                      'BigQuery',
                      'Snowflake',
                      'dbt',
                      'Power BI',
                      'Tableau',
                      'Looker',
                      'Airflow',
                      'Git',
                      'Jupyter',
                      'scikit-learn',
                      'Excel',
                      'R',
                      'Figma',
                    ].map((tech, i) => (
                      <span
                        key={tech}
                        className={cn(
                          'rounded-lg border border-border/60 bg-background/60 px-2.5 py-1',
                          'text-xs font-bold text-foreground/80 transition-all',
                          'hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/8 hover:text-primary hover:shadow-md hover-soft-ring'
                        )}
                        style={{ transitionDelay: `${i * 15}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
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

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-border/60 bg-dots py-8">
            {/* Edge fades for the marquee */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
              aria-hidden
            />
            <div className="space-y-4">
              <TechMarquee
                items={[
                  'SQL',
                  'Python',
                  'Pandas',
                  'BigQuery',
                  'Snowflake',
                  'dbt',
                  'Power BI',
                ]}
                speed={30}
                direction="left"
              />
              <TechMarquee
                items={[
                  'Tableau',
                  'Looker',
                  'Airflow',
                  'Git',
                  'Jupyter',
                  'scikit-learn',
                  'Excel',
                  'R',
                  'Figma',
                ]}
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
