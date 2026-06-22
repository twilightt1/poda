'use client'

import * as React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { changelog, type ChangelogEntry } from '@/lib/portfolio-data'

const STORAGE_KEY = 'portfolio:whats-new-seen'
const OPEN_EVENT = 'open-whats-new'
const MARKED_READ_EVENT = 'whats-new-marked-read'

type EntryType = ChangelogEntry['type']

interface TypeConfig {
  /** Dot + accent color token (Tailwind `bg-chart-x`). */
  dot: string
  /** Badge text color override. */
  text: string
  /** Badge background override. */
  bg: string
  /** Vietnamese label. */
  label: string
}

const TYPE_CONFIG: Record<EntryType, TypeConfig> = {
  feature: {
    dot: 'bg-chart-1',
    text: 'text-chart-1',
    bg: 'bg-chart-1/10',
    label: 'Tính năng',
  },
  improvement: {
    dot: 'bg-chart-2',
    text: 'text-chart-2',
    bg: 'bg-chart-2/10',
    label: 'Cải thiện',
  },
  fix: {
    dot: 'bg-chart-4',
    text: 'text-chart-4',
    bg: 'bg-chart-4/10',
    label: 'Sửa lỗi',
  },
  announcement: {
    dot: 'bg-chart-3',
    text: 'text-chart-3',
    bg: 'bg-chart-3/10',
    label: 'Thông báo',
  },
}

const dateFormatter = new Intl.DateTimeFormat('vi-VN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function formatVietnameseDate(iso: string): string {
  // Parse as local date to avoid timezone shifting the day.
  const parts = iso.split('-').map(Number)
  if (parts.length !== 3 || parts.some((p) => Number.isNaN(p))) return iso
  const [year, month, day] = parts
  const d = new Date(year, month - 1, day)
  return dateFormatter.format(d)
}

/** Write every entry id into localStorage and notify the bell button. */
function markAllAsRead() {
  try {
    const ids = changelog.map((entry) => entry.id)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    window.dispatchEvent(new CustomEvent(MARKED_READ_EVENT))
  } catch {
    /* localStorage may be unavailable (private mode) — fail silently. */
  }
}

export function WhatsNewSheet() {
  const [open, setOpen] = React.useState(false)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    const onOpen = () => {
      setOpen(true)
      // Defer marking read so the badge pulse is briefly visible before clearing.
      window.requestAnimationFrame(() => markAllAsRead())
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-border/60 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border/60 bg-gradient-to-br from-chart-1/10 to-chart-2/10 px-6 pr-10 pb-4 pt-5">
          <SheetTitle className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-4 w-4 text-chart-1" aria-hidden />
            <span className="text-gradient">Có gì mới?</span>
          </SheetTitle>
          <SheetDescription className="text-xs">
            Nhật ký cập nhật portfolio
          </SheetDescription>
        </SheetHeader>

        <div
          className="scrollbar-thin flex-1 overflow-y-auto px-4 py-4"
          role="region"
          aria-label="Danh sách cập nhật"
        >
          <ol className="flex flex-col gap-2.5">
            {changelog.map((entry, index) => {
              const cfg = TYPE_CONFIG[entry.type]
              const isLast = index === changelog.length - 1
              return (
                <li
                  key={entry.id}
                  className="relative flex gap-3"
                >
                  {/* Timeline rail: dot + connecting line */}
                  <div className="relative flex flex-col items-center pt-1.5">
                    <motion.span
                      className={cn(
                        'relative z-10 h-3 w-3 rounded-full ring-2 ring-background',
                        cfg.dot,
                      )}
                      initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: reduceMotion ? 0 : 0.18 + index * 0.06,
                        type: 'spring',
                        stiffness: 480,
                        damping: 26,
                      }}
                      aria-hidden
                    />
                    {!isLast && (
                      <span
                        className="mt-1 w-px flex-1 bg-gradient-to-b from-border/70 to-border/30"
                        aria-hidden
                      />
                    )}
                  </div>

                  {/* Card */}
                  <div className="glass scroll-reveal-up mb-0.5 flex-1 rounded-lg border border-border/50 p-3 shadow-sm">
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                        {entry.version}
                      </span>
                      <Badge
                        variant="secondary"
                        className={cn(
                          'border-transparent text-[10px] font-medium',
                          cfg.bg,
                          cfg.text,
                        )}
                      >
                        {cfg.label}
                      </Badge>
                      <time
                        className="ml-auto text-[11px] tabular-nums text-muted-foreground"
                        dateTime={entry.date}
                      >
                        {formatVietnameseDate(entry.date)}
                      </time>
                    </div>
                    <h4 className="text-sm font-semibold leading-snug">
                      {entry.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {entry.description}
                    </p>
                    {entry.tag && (
                      <Badge
                        variant="secondary"
                        className="mt-2 text-[10px] font-medium"
                      >
                        {entry.tag}
                      </Badge>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <SheetFooter className="border-t border-border/60 px-6 py-3">
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Heart
              className="h-3 w-3 fill-chart-4 text-chart-4"
              aria-hidden
            />
            Cảm ơn bạn đã theo dõi hành trình của tôi 🌿
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
