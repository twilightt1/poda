'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import { Lightbulb, LineChart as LineChartIcon, ScatterChart as ScatterIcon, Gauge, Grid3x3, Sparkles } from 'lucide-react'

import { composedMonthly, scatterSpend, radialKpi, heatmapData, showcaseItems } from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const tooltipStyle = {
  backgroundColor: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: '0.5rem',
  fontSize: '0.75rem',
  color: 'var(--popover-foreground)',
  boxShadow: '0 4px 12px -2px rgb(0 0 0 / 0.15)',
}

const axisTick = { fill: 'var(--muted-foreground)', fontSize: 11 }

function ComposedChartView() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={composedMonthly} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis yAxisId="left" tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis yAxisId="right" orientation="right" tick={axisTick} tickLine={false} axisLine={false} unit="%" domain={[0, 40]} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--accent)', opacity: 0.4 }} />
        <Bar yAxisId="left" dataKey="revenue" fill="var(--chart-1)" radius={[4, 4, 0, 0]} barSize={18} name="Doanh thu (tỷ)" />
        <Line yAxisId="right" type="monotone" dataKey="margin" stroke="var(--chart-3)" strokeWidth={2.5} dot={{ r: 3, fill: 'var(--chart-3)' }} name="Biên LN (%)" />
        <Line yAxisId="left" type="monotone" dataKey="target" stroke="var(--chart-2)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} name="Mục tiêu" />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
      </ComposedChart>
    </ResponsiveContainer>
  )
}

function ScatterChartView() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 8, right: 12, bottom: 0, left: -16 }}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="spend"
          name="Chi phí"
          unit=" tr"
          tick={axisTick}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="number"
          dataKey="revenue"
          name="Doanh thu"
          unit=" tr"
          tick={axisTick}
          tickLine={false}
          axisLine={false}
        />
        <ZAxis type="number" dataKey="roas" range={[80, 400]} name="ROAS" />
        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ strokeDasharray: '3 3', stroke: 'var(--muted-foreground)' }}
          formatter={(v: number, n: string) => [`${v}${n === 'ROAS' ? 'x' : ' tr'}`, n]}
        />
        <Scatter data={scatterSpend} fill="var(--chart-2)" fillOpacity={0.7} isAnimationActive animationDuration={1100}>
          {scatterSpend.map((entry, i) => (
            <Cell
              key={i}
              fill={entry.roas >= 3.8 ? 'var(--chart-1)' : entry.roas >= 3.4 ? 'var(--chart-2)' : 'var(--chart-4)'}
            />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  )
}

function RadialBarView() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart
        cx="50%"
        cy="50%"
        innerRadius="22%"
        outerRadius="100%"
        barSize={11}
        data={radialKpi}
        startAngle={90}
        endAngle={-270}
      >
        <PolarAngleAxis dataKey="value" domain={[0, 100]} tick={false} />
        <PolarRadiusAxis tick={false} axisLine={false} />
        <RadialBar dataKey="value" background={{ fill: 'var(--muted)' }} cornerRadius={6} isAnimationActive animationDuration={1100}>
          {radialKpi.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </RadialBar>
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, 'Hoàn thành']} />
      </RadialBarChart>
    </ResponsiveContainer>
  )
}

const heatmapHours = ['h6', 'h9', 'h12', 'h15', 'h18', 'h21', 'h0'] as const
const hourLabels: Record<string, string> = {
  h6: '6h', h9: '9h', h12: '12h', h15: '15h', h18: '18h', h21: '21h', h0: '0h',
}

function heatColor(v: number) {
  // 0-100 → emerald gradient intensity
  const alpha = 0.12 + (v / 100) * 0.88
  return `color-mix(in oklch, var(--chart-1) ${Math.round(alpha * 100)}%, var(--card))`
}

function HeatmapView() {
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-[auto_repeat(7,1fr)] gap-1.5 text-xs">
        <div />
        {heatmapHours.map((h) => (
          <div key={h} className="text-center text-[10px] font-medium text-muted-foreground">
            {hourLabels[h]}
          </div>
        ))}
        {heatmapData.map((row) => (
          <React.Fragment key={row.day}>
            <div className="flex items-center pr-2 text-[10px] font-medium text-muted-foreground">
              {row.day}
            </div>
            {heatmapHours.map((h) => {
              const v = row[h]
              return (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.12 }}
                  className="group relative flex aspect-square items-center justify-center rounded-md text-[9px] font-semibold text-primary-foreground/90"
                  style={{ backgroundColor: heatColor(v) }}
                  title={`${row.day} ${hourLabels[h]}: ${v}%`}
                >
                  <span className={cn(v > 55 ? 'opacity-90' : 'opacity-0')}>{v}</span>
                </motion.div>
              )
            })}
          </React.Fragment>
        ))}
      </div>
      {/* Legend gradient */}
      <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
        <span>Thấp</span>
        <div
          className="h-2 w-24 rounded-full"
          style={{ background: 'linear-gradient(90deg, color-mix(in oklch, var(--chart-1) 12%, var(--card)), var(--chart-1))' }}
        />
        <span>Cao</span>
      </div>
    </div>
  )
}

const chartRenderers: Record<string, () => React.ReactElement> = {
  composed: ComposedChartView,
  scatter: ScatterChartView,
  radial: RadialBarView,
  heatmap: HeatmapView,
}

const typeIcons = {
  composed: LineChartIcon,
  scatter: ScatterIcon,
  radial: Gauge,
  heatmap: Grid3x3,
} as const

const typeLabels = {
  composed: 'Composed Chart',
  scatter: 'Scatter Plot',
  radial: 'Radial Bar',
  heatmap: 'Heatmap',
} as const

export function ShowcaseSection() {
  return (
    <section id="showcase" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-radial-fade opacity-50" aria-hidden />
      <div
        className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-chart-2/10 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="DataViz Showcase"
          title={
            <>
              Trực quan hóa <span className="text-gradient">nhiều kiểu biểu đồ</span>
            </>
          }
          description="Bộ sưu tập các kiểu biểu đồ tôi thường sử dụng để kể câu chuyện dữ liệu — từ composed chart đến heatmap, mỗi loại phục vụ một mục đích phân tích riêng."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {showcaseItems.map((item, i) => {
            const Icon = typeIcons[item.type]
            const Renderer = chartRenderers[item.type]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Card className="group relative h-full overflow-hidden border-border/60 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl card-hover-lift glass">
                  {/* Top accent line that grows on hover */}
                  <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary via-chart-2 to-chart-3 transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
                  <CardContent className="relative p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:rotate-3">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-lg font-bold leading-tight tracking-tight hover-shimmer-underline">{item.title}</h3>
                          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                            {typeLabels[item.type]}
                          </p>
                        </div>
                      </div>
                      <Sparkles className="h-4 w-4 shrink-0 text-primary/40 transition-all duration-300 group-hover:text-primary group-hover:scale-125" />
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{item.caption}</p>

                    <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-background/60 to-background/20 p-2 transition-colors group-hover:border-primary/30">
                      {/* Scan-line accent on hover */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                      <Renderer />
                    </div>

                    <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-primary/8 p-3 transition-colors group-hover:bg-primary/12">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
                      <p className="text-xs leading-relaxed text-foreground/80">
                        <span className="font-bold text-primary">Insight: </span>
                        {item.insight}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Chart-type legend strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-border/60 bg-card/50 p-5 text-sm glass"
        >
          <span className="font-semibold text-muted-foreground">Tôi làm chủ 12+ kiểu biểu đồ, trong đó:</span>
          {[
            { label: 'Line / Area', count: ' realtime' },
            { label: 'Bar / Column', count: ' so sánh' },
            { label: 'Pie / Donut', count: ' cơ cấu' },
            { label: 'Scatter / Bubble', count: ' tương quan' },
            { label: 'Heatmap', count: ' mật độ' },
            { label: 'Funnel', count: ' chuyển đổi' },
          ].map((t) => (
            <span key={t.label} className="group/legend inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform group-hover/legend:scale-150" />
              {t.label}
              <span className="text-xs text-muted-foreground">{t.count}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
