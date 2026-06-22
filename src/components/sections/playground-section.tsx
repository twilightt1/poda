'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Activity,
  AreaChart as AreaChartIcon,
  BarChart3,
  Coins,
  LineChart as LineChartIcon,
  Percent,
  RotateCcw,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react'

import {
  formatPlaygroundValue,
  generateSeries,
  playgroundDatasets,
  playgroundRanges,
  type PlaygroundDataset,
  type PlaygroundPoint,
} from '@/lib/portfolio-data'
import { SectionHeader } from '@/components/site/section-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

type ChartType = 'area' | 'bar' | 'line'

const DEFAULT_DATASET_ID = 'revenue'
const DEFAULT_RANGE_ID = '30d'
const DEFAULT_CHART_TYPE: ChartType = 'area'

const tooltipStyle = {
  backgroundColor: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: '0.5rem',
  fontSize: '0.75rem',
  color: 'var(--popover-foreground)',
  boxShadow: '0 4px 12px -2px rgb(0 0 0 / 0.15)',
} as const

const axisTick = { fill: 'var(--muted-foreground)', fontSize: 11 } as const

const chartTypeLabels: Record<ChartType, string> = {
  area: 'Area',
  bar: 'Bar',
  line: 'Line',
}

/**
 * Animated number that counts up from the previous displayed value to the new
 * target using requestAnimationFrame (easeOutCubic). Used in KPI cards so
 * toggling controls feels live. Initial state is 0 → animates to target on
 * first mount (after the section becomes interactive on the client).
 */
function AnimatedNumber({
  value,
  format,
  duration = 800,
}: {
  value: number
  format: (n: number) => string
  duration?: number
}) {
  const [display, setDisplay] = React.useState(0)
  const displayRef = React.useRef(0)
  const rafRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    const from = displayRef.current
    const to = value
    if (Math.abs(to - from) < 0.0001) {
      setDisplay(to)
      displayRef.current = to
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const next = from + (to - from) * eased
      displayRef.current = next
      setDisplay(next)
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        displayRef.current = to
        rafRef.current = null
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [value, duration])

  return <span className="tabular-nums">{format(display)}</span>
}

function TogglePill({
  active,
  onClick,
  ariaLabel,
  children,
}: {
  active: boolean
  onClick: () => void
  ariaLabel: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
        active
          ? 'border-primary/50 bg-primary text-primary-foreground shadow-sm'
          : 'border-border/60 bg-background/60 text-muted-foreground hover:border-primary/30 hover:bg-accent hover:text-foreground'
      )}
    >
      {children}
    </button>
  )
}

function DatasetIcon({ id, className }: { id: string; className?: string }) {
  if (id === 'revenue') return <Coins className={className} aria-hidden />
  if (id === 'users') return <Users className={className} aria-hidden />
  return <Percent className={className} aria-hidden />
}

function ChartTypeIcon({ type, className }: { type: ChartType; className?: string }) {
  if (type === 'area') return <AreaChartIcon className={className} aria-hidden />
  if (type === 'bar') return <BarChart3 className={className} aria-hidden />
  return <LineChartIcon className={className} aria-hidden />
}

function KpiCard({
  label,
  value,
  format,
  accent,
  icon: Icon,
  index,
  ready,
}: {
  label: string
  value: number
  format: (n: number) => string
  accent: string
  icon: React.ComponentType<{ className?: string }>
  index: number
  ready: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Card className="card-hover-lift h-full overflow-hidden border-border/60">
        <CardContent className="p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: `color-mix(in oklch, ${accent} 14%, transparent)`,
                color: accent,
              }}
            >
              <Icon className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {ready ? (
              <AnimatedNumber value={value} format={format} />
            ) : (
              <Skeleton className="h-7 w-24" />
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ChartArea({
  type,
  series,
  dataset,
  compare,
}: {
  type: ChartType
  series: PlaygroundPoint[]
  dataset: PlaygroundDataset
  compare: boolean
}) {
  const yFormatter = (v: number) => formatPlaygroundValue(v, dataset.unit)

  const sharedAxes = (
    <>
      <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
      <XAxis
        dataKey="label"
        tick={axisTick}
        tickLine={false}
        axisLine={false}
        minTickGap={10}
      />
      <YAxis
        tick={axisTick}
        tickLine={false}
        axisLine={false}
        width={52}
        tickFormatter={yFormatter}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        cursor={{ fill: 'var(--accent)', opacity: 0.4 }}
        formatter={(value: number, name: string) => [
          formatPlaygroundValue(value, dataset.unit),
          name,
        ]}
      />
    </>
  )

  const comparisonLine = compare ? (
    <Line
      type="monotone"
      dataKey="prev"
      stroke="var(--chart-4)"
      strokeWidth={2}
      strokeDasharray="5 4"
      dot={false}
      name="Kỳ trước"
      isAnimationActive
      animationDuration={800}
    />
  ) : null

  if (type === 'area') {
    return (
      <AreaChart data={series} margin={{ top: 8, right: 12, bottom: 0, left: -4 }}>
        <defs>
          <linearGradient id="pgAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={dataset.color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={dataset.color} stopOpacity={0.04} />
          </linearGradient>
        </defs>
        {sharedAxes}
        <Area
          type="monotone"
          dataKey="value"
          stroke={dataset.color}
          strokeWidth={2.5}
          fill="url(#pgAreaFill)"
          name="Hiện tại"
          isAnimationActive
          animationDuration={900}
          dot={false}
          activeDot={{ r: 4, fill: dataset.color }}
        />
        {comparisonLine}
      </AreaChart>
    )
  }

  if (type === 'bar') {
    return (
      <BarChart data={series} margin={{ top: 8, right: 12, bottom: 0, left: -4 }}>
        {sharedAxes}
        <Bar
          dataKey="value"
          radius={[4, 4, 0, 0]}
          barSize={18}
          name="Hiện tại"
          isAnimationActive
          animationDuration={900}
        >
          {series.map((p, i) => (
            <Cell
              key={`bar-${p.label}-${i}`}
              fill={dataset.color}
              fillOpacity={i === series.length - 1 ? 1 : 0.78}
            />
          ))}
        </Bar>
        {comparisonLine}
      </BarChart>
    )
  }

  return (
    <LineChart data={series} margin={{ top: 8, right: 12, bottom: 0, left: -4 }}>
      {sharedAxes}
      <Line
        type="monotone"
        dataKey="value"
        stroke={dataset.color}
        strokeWidth={2.5}
        dot={{ r: 2.5, fill: dataset.color }}
        activeDot={{ r: 5, fill: dataset.color }}
        name="Hiện tại"
        isAnimationActive
        animationDuration={900}
      />
      {comparisonLine}
    </LineChart>
  )
}

export function PlaygroundSection() {
  const [datasetId, setDatasetId] = React.useState(DEFAULT_DATASET_ID)
  const [rangeId, setRangeId] = React.useState(DEFAULT_RANGE_ID)
  const [chartType, setChartType] = React.useState<ChartType>(DEFAULT_CHART_TYPE)
  const [compare, setCompare] = React.useState(false)
  // `mounted` gates the chart + KPI numbers so recharts (which measures DOM)
  // and the count-up animation only run on the client — avoiding any SSR
  // hydration mismatch. The series itself is computed deterministically
  // (LCG, no Math.random) so server/client produce identical values.
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const dataset = React.useMemo(
    () => playgroundDatasets.find((d) => d.id === datasetId) ?? playgroundDatasets[0],
    [datasetId]
  )
  const range = React.useMemo(
    () => playgroundRanges.find((r) => r.id === rangeId) ?? playgroundRanges[0],
    [rangeId]
  )

  const series = React.useMemo(
    () =>
      generateSeries(
        dataset.seed,
        range.points,
        dataset.base,
        dataset.volatility,
        range.labelTemplate
      ),
    [dataset, range]
  )

  const kpis = React.useMemo(() => {
    if (series.length === 0) return { total: 0, average: 0, growth: 0 }
    const total = series.reduce((sum, p) => sum + p.value, 0)
    const average = total / series.length
    const first = series[0].value
    const last = series[series.length - 1].value
    const growth = first > 0 ? ((last - first) / first) * 100 : 0
    return { total, average, growth }
  }, [series])

  const reset = React.useCallback(() => {
    setDatasetId(DEFAULT_DATASET_ID)
    setRangeId(DEFAULT_RANGE_ID)
    setChartType(DEFAULT_CHART_TYPE)
    setCompare(false)
  }, [])

  const formatValue = React.useCallback(
    (v: number) => formatPlaygroundValue(v, dataset.unit),
    [dataset.unit]
  )

  const formatGrowth = React.useCallback(
    (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`,
    []
  )

  const ready = mounted
  const growthUp = kpis.growth >= 0

  return (
    <section id="playground" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-grid opacity-30" aria-hidden />
      <div
        className="absolute left-1/2 top-8 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-chart-1/10 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Metrics Playground"
          title={
            <>
              Khám phá dữ liệu <span className="text-gradient">tương tác</span>
            </>
          }
          description="Mini-dashboard trực quan — bạn có thể đổi dataset, khoảng thời gian và kiểu biểu đồ để xem dữ liệu cập nhật theo thời gian thực."
        />

        <div className="mt-5 flex justify-center">
          <Badge
            variant="outline"
            className="gap-2 border-border/60 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chart-1 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-chart-1" />
            </span>
            Dữ liệu mẫu tương tác
          </Badge>
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <Card className="border-border/60">
            <CardContent className="p-4 sm:p-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
                {/* Dataset */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Dataset
                  </span>
                  <div
                    role="group"
                    aria-label="Chọn dataset"
                    className="flex flex-wrap gap-1.5"
                  >
                    {playgroundDatasets.map((d) => (
                      <TogglePill
                        key={d.id}
                        active={d.id === datasetId}
                        onClick={() => setDatasetId(d.id)}
                        ariaLabel={`Dataset: ${d.label}`}
                      >
                        <DatasetIcon id={d.id} className="h-3.5 w-3.5" />
                        {d.label}
                      </TogglePill>
                    ))}
                  </div>
                </div>

                {/* Range */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Khoảng thời gian
                  </span>
                  <div
                    role="group"
                    aria-label="Chọn khoảng thời gian"
                    className="flex flex-wrap gap-1.5"
                  >
                    {playgroundRanges.map((r) => (
                      <TogglePill
                        key={r.id}
                        active={r.id === rangeId}
                        onClick={() => setRangeId(r.id)}
                        ariaLabel={`Khoảng thời gian: ${r.label}`}
                      >
                        {r.label}
                      </TogglePill>
                    ))}
                  </div>
                </div>

                {/* Chart type */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Kiểu biểu đồ
                  </span>
                  <div
                    role="group"
                    aria-label="Chọn kiểu biểu đồ"
                    className="flex flex-wrap gap-1.5"
                  >
                    {(['area', 'bar', 'line'] as ChartType[]).map((t) => (
                      <TogglePill
                        key={t}
                        active={t === chartType}
                        onClick={() => setChartType(t)}
                        ariaLabel={`Kiểu biểu đồ: ${chartTypeLabels[t]}`}
                      >
                        <ChartTypeIcon type={t} className="h-3.5 w-3.5" />
                        <span>{chartTypeLabels[t]}</span>
                      </TogglePill>
                    ))}
                  </div>
                </div>

                {/* Compare + Reset */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    So sánh &amp; đặt lại
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <Switch
                        checked={compare}
                        onCheckedChange={setCompare}
                        aria-label="So sánh với kỳ trước"
                      />
                      <span className="text-sm">Kỳ trước</span>
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={reset}
                      aria-label="Đặt lại các tùy chọn mặc định"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* KPI cards */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <KpiCard
            label="Tổng"
            value={kpis.total}
            format={formatValue}
            accent="var(--chart-1)"
            icon={Coins}
            index={0}
            ready={ready}
          />
          <KpiCard
            label="Trung bình"
            value={kpis.average}
            format={formatValue}
            accent="var(--chart-2)"
            icon={Activity}
            index={1}
            ready={ready}
          />
          <KpiCard
            label="Tăng trưởng"
            value={kpis.growth}
            format={formatGrowth}
            accent={growthUp ? 'var(--chart-1)' : 'var(--chart-4)'}
            icon={growthUp ? TrendingUp : TrendingDown}
            index={2}
            ready={ready}
          />
        </div>

        {/* Main chart */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5"
        >
          <Card className="overflow-hidden border-border/60">
            <CardContent className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in oklch, ${dataset.color} 14%, transparent)`,
                      color: dataset.color,
                    }}
                  >
                    <ChartTypeIcon type={chartType} className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-tight">
                      {dataset.label} — {range.label}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Đơn vị: {dataset.unit}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: dataset.color }}
                      aria-hidden
                    />
                    Hiện tại
                  </span>
                  {compare && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-0.5 w-4 rounded-full"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(90deg, var(--chart-4) 0 4px, transparent 4px 8px)',
                        }}
                        aria-hidden
                      />
                      Kỳ trước
                    </span>
                  )}
                </div>
              </div>

              <div
                className="h-72 w-full sm:h-80"
                role="img"
                aria-label={`Biểu đồ ${chartTypeLabels[chartType]} thể hiện ${dataset.label} theo ${range.label.toLowerCase()}, ${series.length} điểm dữ liệu`}
              >
                {!ready ? (
                  <Skeleton className="h-full w-full rounded-lg" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <ChartArea
                      type={chartType}
                      series={series}
                      dataset={dataset}
                      compare={compare}
                    />
                  </ResponsiveContainer>
                )}
              </div>

              <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden />
                <span>
                  Thử đổi dataset, khoảng thời gian và kiểu biểu đồ để xem dữ liệu
                  thay đổi. Mọi giá trị được sinh bằng thuật toán LCG xác định —
                  không dùng hàm ngẫu nhiên, đảm bảo ổn định giữa SSR và client.
                </span>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
