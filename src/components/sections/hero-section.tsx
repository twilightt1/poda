'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { Briefcase, Folder, LayoutDashboard, TrendingUp, ArrowRight, Download, Sparkles } from 'lucide-react'

import { profile, stats, revenueTrend } from '@/lib/portfolio-data'
import { useCountUp } from '@/hooks/use-count-up'
import { Button } from '@/components/ui/button'
import { Magnetic } from '@/components/site/magnetic'
import { AnimatedParticles } from '@/components/site/animated-particles'
import { TypingText } from '@/components/site/typing-text'
import { cn } from '@/lib/utils'

const iconMap = {
  briefcase: Briefcase,
  folder: Folder,
  'layout-dashboard': LayoutDashboard,
  'trending-up': TrendingUp,
} as const

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[number]
  index: number
}) {
  const { value, ref } = useCountUp(stat.value, 1600)
  const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? TrendingUp
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur card-hover-lift hover:border-primary/40"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
      </div>
      <p className="text-2xl font-bold tracking-tight tabular-nums">
        <span ref={ref}>{value}</span>
        <span className="text-primary">{stat.suffix}</span>
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
    </motion.div>
  )
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36"
      aria-label="Giới thiệu"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-grid" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-aurora" aria-hidden />
      <AnimatedParticles />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.55_0.13_162/0.18),transparent)]"
        aria-hidden
      />
      <div
        className="absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-chart-2/20 blur-3xl animate-pulse-slow"
        aria-hidden
      />
      <div
        className="absolute top-40 -left-20 -z-10 h-64 w-64 rounded-full bg-chart-1/15 blur-3xl animate-pulse-slow"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.05]"
            >
              Xin chào, tôi là <br className="hidden sm:block" />
              <span className="text-gradient">{profile.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-foreground/90 sm:text-xl"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                {profile.role}
              </span>
              <span className="text-muted-foreground">·</span>
              {/* Static text for SSR/SEO, replaced by TypingText on client */}
              <span className="text-muted-foreground sm:hidden">{profile.tagline}</span>
              <span className="hidden text-muted-foreground sm:inline">
                <TypingText
                  texts={[
                    'Biến dữ liệu thô thành quyết định kinh doanh',
                    'Từ SQL đến Storytelling',
                    'Dashboard thiết kế cho người ra quyết định',
                    'Insight hành động từ big data',
                  ]}
                  speed={60}
                  pauseDuration={2000}
                />
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-5 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
            >
              {profile.bioShort}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.35}>
                <Button asChild size="lg" className="group">
                  <a href="#projects">
                    Xem dự án
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Button asChild size="lg" variant="outline">
                  <a href={profile.resumeUrl}>
                    <Download className="mr-1.5 h-4 w-4" />
                    Tải CV
                  </a>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-chart-2" />
                {profile.email}
              </a>
            </motion.div>
          </div>

          {/* Right: visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Scroll to explore indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 hidden justify-center lg:flex"
          aria-hidden
        >
          <a href="#about" className="group flex flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary">
            <span className="uppercase tracking-widest">Cuộn để khám phá</span>
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-border/70 p-1">
              <span className="h-2 w-1 animate-bounce rounded-full bg-primary" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Avatar badge floating top-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute -right-3 -top-6 z-20 sm:-right-5"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />
          <img
            src={profile.avatar}
            alt={`${profile.name} — ${profile.role}`}
            className="glow-ring relative h-20 w-20 rounded-full border-4 border-background object-cover shadow-xl sm:h-24 sm:w-24"
            loading="eager"
          />
          <span className="absolute -bottom-1 -left-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-primary text-[10px] font-bold text-primary-foreground">
            ✓
          </span>
        </div>
      </motion.div>

      {/* Main card */}
      <div className="glow-primary gradient-border relative rounded-3xl border border-border/60 bg-card/80 p-5 backdrop-blur-xl animate-float">
        <div className="flex items-center justify-between pr-16 sm:pr-20">
          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted-foreground">Doanh thu 12 tháng gần nhất</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            <TrendingUp className="h-3 w-3" />
            +116%
          </span>
        </div>

        <div className="mt-5 h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueTrend} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
              <defs>
                <linearGradient id="heroRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--chart-1)"
                strokeWidth={2.5}
                fill="url(#heroRev)"
                isAnimationActive
                animationDuration={1400}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'GMV', value: '9.1 tỷ', delta: '+12%' },
            { label: 'Khách hàng', value: '1.2M', delta: '+8%' },
            { label: 'Tỷ lệ chuyển đổi', value: '4.7%', delta: '+1.1%' },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border border-border/50 bg-background/50 p-2.5">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums">{m.value}</p>
              <p className="text-[10px] font-medium text-primary">{m.delta}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating mini cards */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute -left-4 -top-5 hidden rounded-2xl border border-border/60 bg-card/90 p-3 shadow-lg backdrop-blur-xl sm:block"
      >
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Truy vấn/giờ</p>
        <p className="text-lg font-bold tabular-nums">12.4K</p>
        <div className="mt-1 flex h-6 items-end gap-0.5">
          {[6, 9, 7, 11, 8, 13, 10, 14].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-sm bg-chart-2/70"
              style={{ height: `${(h / 14) * 100}%` }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className={cn(
          'absolute -bottom-5 -right-3 hidden rounded-2xl border border-border/60 bg-card/90 p-3 shadow-lg backdrop-blur-xl sm:block'
        )}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-chart-3/15 text-chart-3">
            <TrendingUp className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">A/B Test</p>
            <p className="text-sm font-semibold">+14% conversion</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
