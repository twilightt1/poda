'use client'

import * as React from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Target,
  TrendingUp,
  CheckCircle2,
  Lightbulb,
  Users,
  Clock,
  Briefcase,
  Github,
  ExternalLink,
  ArrowRight,
} from 'lucide-react'

import type { Project } from '@/lib/portfolio-data'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { ProjectShare } from '@/components/site/project-share'

const tooltipStyle = {
  backgroundColor: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: '0.5rem',
  fontSize: '0.75rem',
  color: 'var(--popover-foreground)',
}

// Larger chart for modal — same logic as ProjectChart but bigger
function getChartData(project: Project) {
  const base = project.id.charCodeAt(1) % 7
  switch (project.category) {
    case 'BI Dashboard':
      return Array.from({ length: 12 }, (_, i) => ({
        x: `T${i + 1}`,
        v: 30 + ((i * 9 + base * 4) % 65),
        target: 40 + ((i * 7 + base * 3) % 50),
      }))
    case 'Phân tích dự đoán':
      return Array.from({ length: 12 }, (_, i) => ({
        x: `T${i + 1}`,
        actual: 35 + ((i * 4 + base) % 50),
        predicted: 33 + ((i * 4 + base + 2) % 50),
      }))
    case 'ETL Pipeline':
      return Array.from({ length: 8 }, (_, i) => ({
        x: `P${i + 1}`,
        success: 88 + ((i * 2) % 12),
        failed: 2 + ((i * 3) % 8),
      }))
    case 'A/B Testing':
      return Array.from({ length: 6 }, (_, i) => ({
        x: `Test ${i + 1}`,
        control: 30 + ((i * 5) % 25),
        variant: 35 + ((i * 7) % 35),
      }))
  }
}

function ModalChart({ project }: { project: Project }) {
  const data = getChartData(project)
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {project.category === 'Phân tích dự đoán' ? (
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
            <XAxis dataKey="x" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="actual" stroke="var(--muted-foreground)" strokeWidth={2} dot={false} name="Thực tế" />
            <Line type="monotone" dataKey="predicted" stroke={project.accent} strokeWidth={2.5} strokeDasharray="5 4" dot={false} name="Dự đoán" />
          </LineChart>
        ) : project.category === 'ETL Pipeline' ? (
          <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
            <XAxis dataKey="x" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--accent)', opacity: 0.4 }} />
            <Bar dataKey="success" stackId="a" fill={project.accent} radius={[0, 0, 0, 0]} name="Thành công" />
            <Bar dataKey="failed" stackId="a" fill="var(--chart-4)" radius={[4, 4, 0, 0]} name="Thất bại" />
          </BarChart>
        ) : project.category === 'A/B Testing' ? (
          <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
            <XAxis dataKey="x" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--accent)', opacity: 0.4 }} />
            <Bar dataKey="control" fill="var(--muted-foreground)" fillOpacity={0.5} radius={[4, 4, 0, 0]} name="Control" />
            <Bar dataKey="variant" fill={project.accent} radius={[4, 4, 0, 0]} name="Variant" />
          </BarChart>
        ) : (
          <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id={`m-grad-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={project.accent} stopOpacity={0.55} />
                <stop offset="100%" stopColor={project.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="x" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="v" stroke={project.accent} strokeWidth={2.5} fill={`url(#m-grad-${project.id})`} name="Doanh thu" />
            <Line type="monotone" dataKey="target" stroke="var(--chart-2)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} name="Mục tiêu" />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}

export function ProjectModal({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  if (!project) return null
  const cs = project.caseStudy

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto scrollbar-thin sm:max-w-3xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="border-0 text-[10px] font-semibold uppercase tracking-wide"
              style={{
                backgroundColor: `color-mix(in oklch, ${project.accent} 18%, transparent)`,
                color: project.accent,
              }}
            >
              {project.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{project.period}</span>
          </div>
          <DialogTitle className="text-2xl font-bold leading-tight">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-base">{project.summary}</DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-5">
          {/* Metrics grid */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-border/60 bg-card/50 p-3 text-center"
              >
                <p className="text-xl font-bold tabular-nums" style={{ color: project.accent }}>
                  {m.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-xl border border-border/60 bg-background/40 p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              {project.category === 'Phân tích dự đoán'
                ? 'So sánh giá trị thực tế vs dự đoán (12 tháng)'
                : project.category === 'ETL Pipeline'
                ? 'Tỷ lệ thành công/thất bại pipeline (8 kỳ gần nhất)'
                : project.category === 'A/B Testing'
                ? 'Conversion: Control vs Variant (6 test)'
                : 'Doanh thu thực tế vs mục tiêu (12 tháng)'}
            </p>
            <ModalChart project={project} />
          </div>

          {/* Description */}
          <div>
            <h3 className="mb-2 text-sm font-semibold">Tổng quan dự án</h3>
            <p className="text-sm leading-relaxed text-foreground/85">{project.description}</p>
          </div>

          {/* Case study */}
          {cs && (
            <div className="space-y-4">
              {/* Meta */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { icon: Briefcase, label: 'Vai trò', value: cs.role },
                  { icon: Clock, label: 'Thời lượng', value: cs.duration },
                  { icon: Users, label: 'Team', value: cs.team },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg border border-border/60 p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-tight">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Challenge */}
              <div className="rounded-xl bg-destructive/5 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <Target className="h-4 w-4 text-destructive" />
                  Thách thức
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{cs.challenge}</p>
              </div>

              {/* Approach */}
              <div className="rounded-xl border border-border/60 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Cách tiếp cận
                </h3>
                <ul className="mt-2 space-y-2">
                  {cs.approach.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-foreground/85">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-primary-foreground"
                        style={{ backgroundColor: project.accent }}
                      >
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outcome */}
              <div className="rounded-xl bg-primary/5 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Kết quả & Tác động
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{cs.outcome}</p>
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-background/60 p-2.5">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-xs text-foreground/80">
                    <span className="font-semibold text-primary">Insight chính: </span>
                    {project.impact}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tools */}
          <div>
            <h3 className="mb-2 text-sm font-semibold">Công nghệ & Công cụ</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border/60 bg-background/50 px-2.5 py-1 text-xs font-medium text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-border/60 pt-4">
            <a
              href="#contact"
              onClick={() => onOpenChange(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover-soft-ring"
            >
              Trao đổi dự án tương tự
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-primary/40 hover:text-primary hover-soft-ring"
              type="button"
            >
              <Github className="h-4 w-4" />
              Xem code
            </button>
            <button
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-primary/40 hover:text-primary hover-soft-ring"
              type="button"
            >
              <ExternalLink className="h-4 w-4" />
              Live demo
            </button>
            <div className="ml-auto">
              <ProjectShare project={project} />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
