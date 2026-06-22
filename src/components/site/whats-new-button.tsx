'use client'

import * as React from 'react'
import { Bell } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { changelog } from '@/lib/portfolio-data'

const STORAGE_KEY = 'portfolio:whats-new-seen'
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
    const onMarked = () => refresh()
    window.addEventListener(MARKED_READ_EVENT, onMarked)
    window.addEventListener('focus', onMarked)
    return () => {
      window.removeEventListener(MARKED_READ_EVENT, onMarked)
      window.removeEventListener('focus', onMarked)
    }
  }, [refresh])

  const handleClick = React.useCallback(() => {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT))
  }, [])

  const showBadge = mounted && unread > 0
  const badgeLabel = unread > 9 ? '9+' : String(unread)

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative h-9 w-9 rounded-full border border-border/60 bg-background/60 backdrop-blur transition-colors hover:bg-accent"
      aria-label="Có gì mới? (Xem cập nhật)"
      title="Có gì mới?"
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
  )
}
