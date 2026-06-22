'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
} from 'recharts'
import {
  ArrowUpRight,
  Target,
  TrendingUp,
  Gauge,
  Github,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react'

import { projects, type Project } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { TiltCard } from '@/components/site/tilt-card'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ProjectModal } from '@/components/sections/project-modal'
import { cn } from '@/lib/utils'

const categories = ['Tất cả', 'BI Dashboard', 'Phân tích dự đoán', 'ETL Pipeline', 'A/B Testing'] as const
type Category = (typeof categories)[number]

// Generate small demo datasets per project for the mini chart visual
function getChartData(project: Project) {
  const base = project.id.charCodeAt(1) % 7
  switch (project.category) {
    case 'BI Dashboard':
      return Array.from({ length: 8 }, (_, i) => ({
        x: `W${i + 1}`,
        v: 20 + ((i * 7 + base * 3) % 60),
      }))
    case 'Phân tích dự đoán':
      return Array.from({ length: 10 }, (_, i) => ({
        x: i,
        actual: 30 + ((i * 4 + base) % 50),
        predicted: 28 + ((i * 4 + base + 2) % 50),
      }))
    case 'ETL Pipeline':
      return Array.from({ length: 6 }, (_, i) => ({
        x: `P${i + 1}`,
        v: 40 + ((i * 9 + base * 5) % 55),
      }))
    case 'A/B Testing':
      return [
        { x: 'A', v: 38 },
        { x: 'B', v: 52 },
        { x: 'C', v: 45 },
        { x: 'D', v: 61 },
        { x: 'E', v: 55 },
      ]
  }
}

function ProjectChart({ project }: { project: Project }) {
  const data = getChartData(project)
  return (
    <div className="h-20 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {project.category === 'Phân tích dự đoán' ? (
          <LineChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
            <Line
              type="monotone"
              dataKey="actual"
              stroke="var(--muted-foreground)"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive
              animationDuration={900}
            />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke={project.accent}
              strokeWidth={2}
              strokeDasharray="4 3"
              dot={false}
              isAnimationActive
              animationDuration={900}
            />
          </LineChart>
        ) : project.category === 'ETL Pipeline' || project.category === 'A/B Testing' ? (
          <BarChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
            <Bar dataKey="v" radius={[3, 3, 0, 0]} isAnimationActive animationDuration={900}>
              {data.map((_, i) => (
                <Cell key={i} fill={project.accent} fillOpacity={0.5 + (i % 3) * 0.18} />
              ))}
            </Bar>
          </BarChart>
        ) : (
          <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
            <defs>
              <linearGradient id={`grad-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={project.accent} stopOpacity={0.5} />
                <stop offset="100%" stopColor={project.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={project.accent}
              strokeWidth={2}
              fill={`url(#grad-${project.id})`}
              isAnimationActive
              animationDuration={900}
            />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}

const metricIcons: Record<string, LucideIcon> = {
  default: Target,
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (p: Project) => void
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="h-full"
    >
      <TiltCard tiltAmount={6} className="h-full">
      <Card
        role="button"
        tabIndex={0}
        aria-label={`Xem chi tiết dự án ${project.title}`}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen(project)
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden border-border/60 outline-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {/* Chart header */}
        <div
          className="relative h-28 overflow-hidden border-b border-border/60 px-4 pt-4"
          style={{
            background: `linear-gradient(135deg, color-mix(in oklch, ${project.accent} 14%, var(--card)), var(--card))`,
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <Badge
                variant="secondary"
                className="border-0 text-[10px] font-semibold uppercase tracking-wide"
                style={{ backgroundColor: `color-mix(in oklch, ${project.accent} 18%, transparent)`, color: project.accent }}
              >
                {project.category}
              </Badge>
              <p className="mt-2 text-[11px] font-medium text-muted-foreground">{project.period}</p>
            </div>
            <div className="flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md bg-background/70 text-foreground/70 backdrop-blur hover:text-primary"
                aria-label="Xem mã nguồn"
              >
                <Github className="h-3.5 w-3.5" />
              </span>
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md bg-background/70 text-foreground/70 backdrop-blur hover:text-primary"
                aria-label="Xem chi tiết"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="mt-1">
            <ProjectChart project={project} />
          </div>
        </div>

        <CardContent className="flex flex-1 flex-col p-5">
          <h3 className="flex items-center gap-2 text-lg font-semibold leading-tight">
            {project.title}
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{project.summary}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">{project.description}</p>

          {/* Metrics */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border/60 py-3">
            {project.metrics.map((m) => {
              const Icon = metricIcons.default
              return (
                <div key={m.label} className="text-center">
                  <Icon className="mx-auto mb-0.5 h-3.5 w-3.5 text-muted-foreground" />
                  <p className="text-sm font-bold tabular-nums" style={{ color: project.accent }}>
                    {m.value}
                  </p>
                  <p className="text-[10px] leading-tight text-muted-foreground">{m.label}</p>
                </div>
              )
            })}
          </div>

          {/* Impact */}
          <div className="mt-3 flex items-start gap-2 rounded-lg bg-primary/5 p-2.5">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-xs text-foreground/80">
              <span className="font-semibold text-primary">Tác động: </span>
              {project.impact}
            </p>
          </div>

          {/* Tools */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tools.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border/60 bg-background/50 px-2 py-0.5 text-[11px] font-medium text-foreground/70"
              >
                {t}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
      </TiltCard>
    </motion.article>
  )
}

export function ProjectsSection() {
  const [active, setActive] = React.useState<Category>('Tất cả')
  const [selected, setSelected] = React.useState<Project | null>(null)
  const filtered = React.useMemo(
    () => (active === 'Tất cả' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  // Allow other parts of the app (e.g. the command palette) to deep-open a
  // project modal by dispatching a `open-project-modal` CustomEvent with the
  // project id as `detail`.
  React.useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (typeof id !== 'string') return
      const p = projects.find((x) => x.id === id)
      if (p) setSelected(p)
    }
    window.addEventListener('open-project-modal', handler)
    return () => window.removeEventListener('open-project-modal', handler)
  }, [])

  return (
    <section id="projects" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dự án tiêu biểu"
          title={
            <>
              Những dự án <span className="text-gradient">tạo tác động thực</span>
            </>
          }
          description="Tuyển chọn các dự án thể hiện cách tôi chuyển hóa dữ liệu thành giá trị kinh doanh đo lường được. Nhấn vào mỗi dự án để xem case study chi tiết."
        />

        {/* Filter bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                'relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                active === cat
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {active === cat && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 bg-accent/30 p-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Gauge className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Muốn xem sâu hơn về cách tôi làm việc?</p>
              <p className="text-xs text-muted-foreground">
                Tôi sẵn sàng chia sẻ case study chi tiết và code sample trong buổi phỏng vấn.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            Đặt lịch trao đổi
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <ProjectModal
        project={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </section>
  )
}
