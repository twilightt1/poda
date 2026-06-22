'use client'

/**
 * Client Component wrappers that lazy-load the chart-heavy sections
 * (`ShowcaseSection`, `PlaygroundSection`) with `ssr: false`.
 *
 * In Next.js 16, `next/dynamic` with `ssr: false` is only allowed inside
 * Client Components — Server Components cannot opt out of SSR. These
 * wrappers exist precisely so the Server Component `page.tsx` can stay a
 * Server Component while still deferring the heavy recharts bundles to the
 * client.
 */

import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

function SectionSkeleton() {
  return (
    <div
      className="mx-auto flex h-96 max-w-7xl items-center justify-center rounded-2xl bg-muted/30 animate-pulse"
      aria-hidden
    >
      <div className="flex flex-col items-center gap-3 text-muted-foreground/70">
        <Loader2 className="h-6 w-6 animate-spin text-primary/70" />
        <span className="text-xs uppercase tracking-widest">Đang tải biểu đồ…</span>
      </div>
    </div>
  )
}

const ShowcaseSection = dynamic(
  () => import('@/components/sections/showcase-section').then((m) => m.ShowcaseSection),
  {
    ssr: false,
    loading: () => <SectionSkeleton />,
  }
)

const PlaygroundSection = dynamic(
  () => import('@/components/sections/playground-section').then((m) => m.PlaygroundSection),
  {
    ssr: false,
    loading: () => <SectionSkeleton />,
  }
)

export function LazyShowcase() {
  return (
    <>
      <div className="section-divider mx-auto max-w-7xl" aria-hidden />
      <ShowcaseSection />
    </>
  )
}

export function LazyPlayground() {
  return (
    <>
      <div className="section-divider mx-auto max-w-7xl" aria-hidden />
      <PlaygroundSection />
    </>
  )
}
