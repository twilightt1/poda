'use client'

import * as React from 'react'
import {
  Keyboard,
  Command,
  ArrowUpDown,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

/**
 * A single keyboard shortcut row.
 *
 * `keys` is an ordered list of key labels rendered as <kbd> elements.
 * They are joined with the `join` separator:
 *   - '+' for combos that must be pressed together      (e.g. ["Ctrl","K"])
 *   - '/' for alternatives where either key triggers it  (e.g. ["Page Up","Page Down"])
 */
type Shortcut = {
  description: string
  keys: string[]
  join?: '+' | '/'
}

type ShortcutGroup = {
  id: string
  title: string
  icon: LucideIcon
  shortcuts: Shortcut[]
}

/** True when the event target is something the user types into (form fields). */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  )
}

export function KeyboardShortcutsDialog() {
  const [open, setOpen] = React.useState(false)
  const [isMac, setIsMac] = React.useState(false)

  // Detect platform once on mount so we can render ⌘ on Mac, Ctrl elsewhere.
  React.useEffect(() => {
    setIsMac(
      typeof navigator !== 'undefined' &&
        /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
    )
  }, [])

  // Toggle on `?` (Shift+/) and listen for programmatic open events from
  // other components (e.g. the Command Palette).
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '?') {
        // Don't intercept when the user is typing in a form field — let them
        // type a literal `?` into the contact form message, the command
        // palette search, etc.
        if (isTypingTarget(e.target)) return
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onCustom = () => setOpen(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener(
      'open-keyboard-shortcuts',
      onCustom as EventListener
    )
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener(
        'open-keyboard-shortcuts',
        onCustom as EventListener
      )
    }
  }, [])

  const modKey = isMac ? '⌘' : 'Ctrl'

  const groups: ShortcutGroup[] = [
    {
      id: 'general',
      title: 'Điều hướng chung',
      icon: Command,
      shortcuts: [
        {
          description: 'Mở Command Palette (tìm kiếm nhanh)',
          keys: [modKey, 'K'],
        },
        {
          description: 'Mở "Có gì mới?" (nhật ký cập nhật)',
          keys: [modKey, 'B'],
        },
        {
          description: 'Mở hộp thoại phím tắt này',
          keys: ['?'],
        },
        {
          description: 'Đóng dialog/sheet đang mở',
          keys: ['Esc'],
        },
      ],
    },
    {
      id: 'scroll',
      title: 'Cuộn trang',
      icon: ArrowUpDown,
      shortcuts: [
        {
          description: 'Về đầu trang',
          keys: ['Home'],
        },
        {
          description: 'Xuống cuối trang',
          keys: ['End'],
        },
        {
          description: 'Cuộn lên/xuống một trang',
          keys: ['Page Up', 'Page Down'],
          join: '/',
        },
      ],
    },
  ]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        aria-label="Phím tắt"
        className="sm:max-w-lg gap-0 overflow-hidden rounded-2xl border-border/60 bg-popover p-0 text-popover-foreground shadow-2xl"
      >
        <DialogHeader className="gap-1.5 px-5 pt-5 pb-3 text-left">
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Keyboard className="h-4 w-4" />
            </span>
            Phím tắt
          </DialogTitle>
          <DialogDescription className="text-xs">
            Tất cả phím tắt giúp bạn điều hướng portfolio nhanh hơn.
          </DialogDescription>
        </DialogHeader>

        <div className="scroll-reveal-up max-h-[60vh] overflow-y-auto scrollbar-thin px-2 pb-2">
          {groups.map((group) => {
            const GroupIcon = group.icon
            return (
              <section key={group.id} className="px-1 py-1.5">
                <h3 className="mb-0.5 flex items-center gap-1.5 px-2 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <GroupIcon className="h-3.5 w-3.5" />
                  {group.title}
                </h3>
                <div className="flex flex-col">
                  {group.shortcuts.map((s, i) => (
                    <ShortcutRow
                      key={`${group.id}-${i}`}
                      shortcut={s}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        <div className="border-t border-border/60 bg-muted/30 px-5 py-3">
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Lightbulb className="h-3.5 w-3.5 shrink-0 text-primary/70" />
            <span>
              Mẹo: Bạn cũng có thể mở Command Palette bằng nút tìm kiếm trên
              thanh điều hướng.
            </span>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ---- Sub-component for a single shortcut row -----------------------------

function ShortcutRow({ shortcut }: { shortcut: Shortcut }) {
  const sep = shortcut.join ?? '+'
  return (
    <div className="group/shortcut flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition-all hover:bg-accent/50 hover:pl-3.5">
      <span className="flex items-center gap-2 text-sm text-foreground/85 transition-colors group-hover/shortcut:text-foreground">
        <span className="h-1 w-1 rounded-full bg-transparent transition-colors group-hover/shortcut:bg-primary" aria-hidden />
        {shortcut.description}
      </span>
      <span className="flex shrink-0 items-center">
        {shortcut.keys.map((k, i) => (
          <React.Fragment key={`${k}-${i}`}>
            {i > 0 && (
              <span className="mx-1 text-xs font-semibold text-muted-foreground transition-colors group-hover/shortcut:text-primary/70">
                {sep}
              </span>
            )}
            <kbd
              className="inline-flex min-w-[28px] items-center justify-center rounded-md border border-border bg-muted px-2 py-1 font-mono text-xs font-semibold text-foreground shadow-sm transition-all duration-200 group-hover/shortcut:scale-110 group-hover/shortcut:border-primary/50 group-hover/shortcut:bg-primary/10 group-hover/shortcut:text-primary group-hover/shortcut:shadow-md"
            >
              {k}
            </kbd>
          </React.Fragment>
        ))}
      </span>
    </div>
  )
}
