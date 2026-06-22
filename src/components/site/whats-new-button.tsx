'use client'

import * as React from 'react'
import { Bell, Sparkles, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { changelog } from '@/lib/portfolio-data'

const STORAGE_KEY = 'portfolio:whats-new-seen'
const VISIT_KEY = 'portfolio:whats-new-visited'
const MARKED_READ_EVENT = 'whats-new-marked-read'
const OPEN_EVENT = 'open-whats-new'

/** Safely read the list of dismissed (seen) entry IDs from localStorage. */
function readSeenIds(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(
      parsed.filter((x): x is string => typeof x === 'string'),
    )
  } catch {
    return new Set()
  }
}

export function WhatsNewButton() {
  const [unread, setUnread] = React.useState(0)
  const [mounted, setMounted] = React.useState(false)
  const [showHint, setShowHint] = React.useState(false)

  const refresh = React.useCallback(() => {
    const seen = readSeenIds()
    const count = changelog.reduce(
      (acc, entry) => acc + (seen.has(entry.id) ? 0 : 1),
      0,
    )
    setUnread(count)
  }, [])

  React.useEffect(() => {
    setMounted(true)
    refresh()

    // First-visit onboarding hint — shown once if user hasn't seen the bell before
    try {
      const visited = window.localStorage.getItem(VISIT_KEY)
      if (!visited) {
        // Slight delay so the hint appears after page settles
        const t = window.setTimeout(() => setShowHint(true), 1800)
        window.localStorage.setItem(VISIT_KEY, '1')
        // NOTE: do NOT early-return — we still need to attach event listeners below
        // Cleanup the timeout when component unmounts during the delay
        const cleanupTimeout = () => window.clearTimeout(t)
        const onMarkedFirst = () => refresh()
        window.addEventListener(MARKED_READ_EVENT, onMarkedFirst)
        window.addEventListener('focus', onMarkedFirst)
        return () => {
          cleanupTimeout()
          window.removeEventListener(MARKED_READ_EVENT, onMarkedFirst)
          window.removeEventListener('focus', onMarkedFirst)
        }
      }
    } catch {
      // localStorage unavailable — skip onboarding
    }

    const onMarked = () => refresh()
    window.addEventListener(MARKED_READ_EVENT, onMarked)
    window.addEventListener('focus', onMarked)
    return () => {
      window.removeEventListener(MARKED_READ_EVENT, onMarked)
      window.removeEventListener('focus', onMarked)
    }
  }, [refresh])

  // Ctrl+B (or Cmd+B) keyboard shortcut to open What's New
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'b' || e.key === 'B') && (e.metaKey || e.ctrlKey)) {
        // Don't intercept if user is typing in an input/textarea
        const target = e.target as HTMLElement | null
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
          return
        }
        e.preventDefault()
        window.dispatchEvent(new CustomEvent(OPEN_EVENT))
        setShowHint(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleClick = React.useCallback(() => {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT))
    setShowHint(false)
  }, [])

  const dismissHint = React.useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setShowHint(false)
  }, [])

  const showBadge = mounted && unread > 0
  const badgeLabel = unread > 9 ? '9+' : String(unread)

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative h-9 w-9 rounded-full border border-border/60 bg-background/60 backdrop-blur transition-colors hover:bg-accent hover-soft-ring"
        aria-label="Có gì mới? (Xem cập nhật) — Phím tắt Ctrl+B"
        title="Có gì mới? (Ctrl+B)"
        onClick={handleClick}
      >
        <Bell className="h-[1.1rem] w-[1.1rem]" />
        {showBadge && (
          <span
            className="absolute right-0.5 top-0.5 flex h-4 min-w-4 animate-pulse items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-white shadow-sm ring-2 ring-background"
            aria-label={`${unread} cập nhật mới`}
          >
            {badgeLabel}
          </span>
        )}
      </Button>

      {/* First-visit onboarding hint tooltip */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -4 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute right-0 top-11 z-50 w-64 rounded-xl border border-border/60 bg-popover p-3 shadow-2xl"
            role="dialog"
            aria-labelledby="whats-new-hint-title"
          >
            <div className="absolute -top-1.5 right-3 h-3 w-3 rotate-45 border-l border-t border-border/60 bg-popover" aria-hidden />
            <button
              onClick={dismissHint}
              className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Đóng gợi ý"
            >
              <X className="h-3 w-3" />
            </button>
            <div className="flex items-start gap-2 pr-5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div>
                <p id="whats-new-hint-title" className="text-xs font-semibold text-foreground">
                  Có gì mới?
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                  Theo dõi nhật ký cập nhật portfolio. Mở nhanh bằng <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[9px] font-semibold">Ctrl+B</kbd>.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
