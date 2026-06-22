import Link from 'next/link'
import { ArrowLeft, Activity, Home } from 'lucide-react'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20">
      {/* Background layers (use only existing utility classes) */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            'radial-gradient(60% 50% at 50% 45%, color-mix(in oklch, var(--primary) 18%, transparent), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl animate-pulse-slow"
        style={{ background: 'color-mix(in oklch, var(--chart-1) 22%, transparent)' }}
        aria-hidden
      />

      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        {/* Big 404 */}
        <p className="text-gradient text-8xl font-black leading-none tracking-tighter sm:text-9xl">
          404
        </p>

        <h1 className="mt-8 text-2xl font-semibold tracking-tight sm:text-3xl">
          Trang bạn tìm không tồn tại
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Có thể trang đã được di chuyển hoặc URL không chính xác.
        </p>

        {/* Data-viz easter egg: flatlined "user_engagement" chart */}
        <div
          className="mt-9 w-full max-w-md rounded-xl border border-border/60 bg-card/70 p-4 text-left shadow-sm backdrop-blur-sm"
          aria-label="Biểu đồ minh hoạ lỗi: dữ liệu không tìm thấy"
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Activity className="h-3.5 w-3.5" style={{ color: 'var(--chart-4)' }} />
              <span className="font-mono">user_engagement</span>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
              style={{
                color: 'var(--chart-4)',
                background: 'color-mix(in oklch, var(--chart-4) 14%, transparent)',
              }}
            >
              data not found
            </span>
          </div>

          <svg
            viewBox="0 0 320 80"
            className="h-20 w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="nf-fade" x1="0" x2="1" y1="0" y2="0">
                <stop
                  offset="0%"
                  stopColor="var(--chart-4)"
                  stopOpacity="0.35"
                />
                <stop
                  offset="100%"
                  stopColor="var(--chart-4)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[16, 32, 48, 64].map((y) => (
              <line
                key={y}
                x1="0"
                x2="320"
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.08"
              />
            ))}

            {/* Flatlined area + line — tiny dip suggests where data "died" */}
            <path
              d="M0 40 L120 40 L140 41 L160 40 L320 40 L320 80 L0 80 Z"
              fill="url(#nf-fade)"
            />
            <path
              d="M0 40 L120 40 L140 41 L160 40 L320 40"
              fill="none"
              stroke="var(--chart-4)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* "Dead" marker */}
            <circle cx="160" cy="40" r="3.5" fill="var(--chart-4)" />
          </svg>

          <div className="mt-1 flex justify-between text-[10px] font-mono text-muted-foreground/70">
            <span>T1</span>
            <span>T6</span>
            <span>T12</span>
          </div>
        </div>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Về trang chủ
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2">
            <Link href="/#home">
              <Home className="h-4 w-4" />
              Xem portfolio
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
