'use client'

import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import {
  Search,
  Mail,
  Send,
  Sun,
  Moon,
  ArrowUp,
  Home,
  User,
  BarChart3,
  PieChart,
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  Phone,
  Download,
  TrendingUp,
  Database,
  Lightbulb,
  Keyboard,
  Sparkles,
  Share2,
  type LucideIcon,
} from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import {
  navItems,
  profile,
  projects,
  skillCategories,
  type NavItem,
  type Project,
} from '@/lib/portfolio-data'

// Map nav item href -> icon (subtle, on-theme)
const navIconByHref: Record<string, LucideIcon> = {
  '#home': Home,
  '#about': User,
  '#skills': BarChart3,
  '#showcase': PieChart,
  '#projects': FolderKanban,
  '#experience': Briefcase,
  '#contact': Phone,
}

// Map project category -> icon (sensible default per category)
const projectIconByCategory: Record<Project['category'], LucideIcon> = {
  'BI Dashboard': LayoutDashboard,
  'Phân tích dự đoán': TrendingUp,
  'ETL Pipeline': Database,
  'A/B Testing': PieChart,
}

// Map skill category icon key -> Lucide icon
const skillIconByKey: Record<string, LucideIcon> = {
  'bar-chart-3': BarChart3,
  'pie-chart': PieChart,
  database: Database,
  lightbulb: Lightbulb,
}

type ActionItem = {
  id: string
  label: string
  hint?: string
  icon: LucideIcon
  run: () => void | Promise<void>
}

const RECENT_STORAGE_KEY = 'portfolio:recent-cmd-items'
const RECENT_MAX = 5

/**
 * Fuzzy subsequence matcher.
 *
 * Returns a score in [0, 1]:
 *   - 0  -> search is not a subsequence of value
 *   - >0 -> search is a subsequence; higher score = better match
 *
 * Bonuses (added on top of a 0.5 base score for any subsequence match):
 *   - contiguous substring bonus  (+0.3)  when the entire search appears
 *     as a single run of consecutive characters in value
 *   - word-boundary bonus         (+0.15 * ratio) for chars that match at
 *     a word boundary (start of string, or after a space / hyphen / underscore)
 *   - early-position bonus        (+0.05 * (1 - firstIndex/length)) favouring
 *     matches that start near the beginning of the value
 */
function fuzzyMatch(value: string, search: string): number {
  if (search.length === 0) return 1
  if (search.length > value.length) return 0

  let si = 0
  let lastMatchIndex = -1
  let consecutive = 0
  let maxConsecutive = 0
  let wordBoundaryMatches = 0
  let firstMatchIndex = -1

  for (let vi = 0; vi < value.length && si < search.length; vi++) {
    if (value[vi] === search[si]) {
      if (firstMatchIndex === -1) firstMatchIndex = vi
      const prevChar = vi > 0 ? value[vi - 1] : ''
      const atBoundary =
        vi === 0 || prevChar === ' ' || prevChar === '-' || prevChar === '_'
      if (atBoundary) wordBoundaryMatches++
      consecutive = lastMatchIndex === vi - 1 ? consecutive + 1 : 1
      if (consecutive > maxConsecutive) maxConsecutive = consecutive
      lastMatchIndex = vi
      si++
    } else {
      consecutive = 0
    }
  }

  // Not every char of `search` was found in order -> no match.
  if (si < search.length) return 0

  let score = 0.5
  if (maxConsecutive === search.length) score += 0.3
  score += (wordBoundaryMatches / search.length) * 0.15
  if (firstMatchIndex >= 0 && value.length > 0) {
    score += (1 - firstMatchIndex / value.length) * 0.05
  }
  return Math.min(score, 1)
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const [recentIds, setRecentIds] = React.useState<string[]>([])
  const { resolvedTheme, setTheme } = useTheme()

  // Detect platform for the kbd hint (⌘ on Mac, Ctrl elsewhere).
  const [isMac, setIsMac] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    setIsMac(
      typeof navigator !== 'undefined' &&
        /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
    )

    // Load recent items from localStorage on mount.
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          const ids = parsed
            .filter((x): x is string => typeof x === 'string')
            .slice(0, RECENT_MAX)
          setRecentIds(ids)
        }
      }
    } catch {
      // ignore malformed / unavailable localStorage
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onCustom = () => setOpen(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', onCustom as EventListener)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', onCustom as EventListener)
    }
  }, [])

  const close = React.useCallback(() => setOpen(false), [])

  const scrollToSection = React.useCallback(
    (href: string) => {
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        // Fallback (e.g. on the 404 page) — jump back home then to the section.
        toast.info('Đang chuyển về trang chủ…')
        window.location.href = `/${href}`
      }
    },
    []
  )

  const handleCopyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast.success('Đã sao chép email', { description: profile.email })
    } catch {
      toast.error('Không thể sao chép email', {
        description: 'Trình duyệt không hỗ trợ hoặc đã chặn clipboard.',
      })
    }
  }, [])

  const handleMailto = React.useCallback(() => {
    window.location.href = `mailto:${profile.email}`
  }, [])

  const handleToggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [resolvedTheme, setTheme])

  const handleScrollTop = React.useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleDownloadResume = React.useCallback(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-resume-download]')
    if (btn) {
      btn.click()
    } else {
      toast.error('Không tìm thấy nút tải CV', {
        description: 'Vui lòng mở lại trang và thử lại.',
      })
    }
  }, [])

  // Open the keyboard shortcuts help dialog (handled by
  // <KeyboardShortcutsDialog /> mounted in the root layout).
  const handleOpenKeyboardShortcuts = React.useCallback(() => {
    window.dispatchEvent(new CustomEvent('open-keyboard-shortcuts'))
  }, [])

  // Restart the first-visit onboarding tour (handled by <OnboardingTour />
  // mounted in the root layout).
  const handleRestartOnboarding = React.useCallback(() => {
    window.dispatchEvent(new CustomEvent('restart-onboarding'))
  }, [])

  // Share the whole portfolio — copies URL to clipboard + shows a toast.
  const handleSharePortfolio = React.useCallback(async () => {
    try {
      const url =
        typeof window !== 'undefined'
          ? window.location.href.split('#')[0].split('?')[0]
          : 'https://portfolio.dataviz.dev'
      await navigator.clipboard.writeText(url)
      toast.success('Đã sao chép liên kết portfolio vào clipboard!')
    } catch {
      toast.error('Không thể sao chép. Vui lòng thử lại.')
    }
  }, [])

  // Open a project modal from anywhere via a CustomEvent. Scrolls to the
  // projects section first so the modal context is correct.
  const handleOpenProject = React.useCallback(
    (project: Project) => {
      scrollToSection('#projects')
      // Defer dispatch until after scroll has been requested so the section
      // is the current viewport target when the modal opens.
      window.requestAnimationFrame(() => {
        window.dispatchEvent(
          new CustomEvent<string>('open-project-modal', { detail: project.id })
        )
      })
    },
    [scrollToSection]
  )

  const handleOpenSkill = React.useCallback(() => {
    scrollToSection('#skills')
  }, [scrollToSection])

  const navActions: ActionItem[] = React.useMemo(
    () =>
      navItems.map((item: NavItem, i) => ({
        id: `nav-${item.href}`,
        label: item.label,
        hint: `0${i + 1}`,
        icon: navIconByHref[item.href] ?? Home,
        run: () => {
          scrollToSection(item.href)
        },
      })),
    [scrollToSection]
  )

  const actionItems: ActionItem[] = React.useMemo(
    () => [
      {
        id: 'copy-email',
        label: 'Sao chép email',
        icon: Mail,
        run: handleCopyEmail,
      },
      {
        id: 'mailto',
        label: 'Gửi email cho tôi',
        icon: Send,
        run: handleMailto,
      },
      {
        id: 'toggle-theme',
        label: 'Chuyển đổi giao diện',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        run: handleToggleTheme,
      },
      {
        id: 'scroll-top',
        label: 'Về đầu trang',
        icon: ArrowUp,
        run: handleScrollTop,
      },
      {
        id: 'download-resume',
        label: 'Tải CV',
        icon: Download,
        run: handleDownloadResume,
      },
      {
        id: 'keyboard-shortcuts',
        label: 'Phím tắt',
        hint: '?',
        icon: Keyboard,
        run: handleOpenKeyboardShortcuts,
      },
      {
        id: 'restart-onboarding',
        label: 'Xem lại hướng dẫn',
        icon: Sparkles,
        run: handleRestartOnboarding,
      },
      {
        id: 'share-portfolio',
        label: 'Chia sẻ portfolio',
        icon: Share2,
        run: handleSharePortfolio,
      },
    ],
    [
      resolvedTheme,
      handleCopyEmail,
      handleMailto,
      handleToggleTheme,
      handleScrollTop,
      handleDownloadResume,
      handleOpenKeyboardShortcuts,
      handleRestartOnboarding,
      handleSharePortfolio,
    ]
  )

  const projectActions: ActionItem[] = React.useMemo(
    () =>
      projects.map((p) => ({
        id: `project-${p.id}`,
        label: p.title,
        hint: p.category,
        icon: projectIconByCategory[p.category] ?? FolderKanban,
        run: () => handleOpenProject(p),
      })),
    [handleOpenProject]
  )

  const skillActions: ActionItem[] = React.useMemo(
    () =>
      skillCategories.flatMap((cat, ci) =>
        cat.skills.map((s, si) => ({
          id: `skill-${ci}-${si}`,
          label: s.name,
          hint: cat.title,
          icon: skillIconByKey[cat.icon] ?? BarChart3,
          run: handleOpenSkill,
        }))
      ),
    [handleOpenSkill]
  )

  // Flat lookup of every palette item by id, used to render the "Gần đây"
  // (Recent) group without re-deriving the ActionItem each time.
  const allItemsById = React.useMemo(() => {
    const map = new Map<string, ActionItem>()
    for (const item of [
      ...navActions,
      ...actionItems,
      ...projectActions,
      ...skillActions,
    ]) {
      map.set(item.id, item)
    }
    return map
  }, [navActions, actionItems, projectActions, skillActions])

  // Record a selected item id into the recent list (prepend, dedupe, slice).
  const recordRecent = React.useCallback((id: string) => {
    setRecentIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, RECENT_MAX)
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore write failures (private mode, quota, etc.)
      }
      return next
    })
  }, [])

  const handleSelect = React.useCallback(
    (item: ActionItem) => {
      recordRecent(item.id)
      void item.run()
      close()
    },
    [recordRecent, close]
  )

  const fuzzyFilter = React.useCallback(
    (value: string, searchQuery: string): number =>
      fuzzyMatch(value.toLowerCase(), searchQuery.toLowerCase()),
    []
  )

  // Decide whether to show the "Gần đây" group: only when there are recent
  // items AND either the user hasn't typed anything, or at least one recent
  // item fuzzy-matches the current query.
  const showRecent = React.useMemo(() => {
    if (recentIds.length === 0) return false
    const q = search.trim().toLowerCase()
    if (q === '') return true
    return recentIds.some((id) => {
      const item = allItemsById.get(id)
      if (!item) return false
      const haystack = `${item.label} ${item.hint ?? ''}`.toLowerCase()
      return fuzzyMatch(haystack, q) > 0
    })
  }, [recentIds, search, allItemsById])

  const recentItems = React.useMemo(
    () =>
      recentIds
        .map((id) => allItemsById.get(id))
        .filter((x): x is ActionItem => Boolean(x)),
    [recentIds, allItemsById]
  )

  // Guard against hydration mismatch — render nothing on the server.
  if (!mounted) return null

  const modKey = isMac ? '⌘' : 'Ctrl'

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="max-w-xl gap-0 overflow-hidden rounded-2xl border-border/60 bg-popover p-0 text-popover-foreground shadow-2xl"
      >
        <DialogTitle className="sr-only">Bảng lệnh nhanh</DialogTitle>
        <DialogDescription className="sr-only">
          Tìm kiếm điều hướng và các hành động nhanh trong portfolio.
        </DialogDescription>

        <Command
          filter={fuzzyFilter}
          onValueChange={setSearch}
          className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-1.5 [&_[cmdk-group]]:py-1"
        >
          {/* Search input with Search icon + kbd hint */}
          <div
            data-slot="command-input-wrapper"
            className="flex h-12 items-center gap-2.5 border-b border-border/60 px-3.5"
          >
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <CommandPrimitive.Input
              data-slot="command-input"
              placeholder="Tìm điều hướng, dự án, kỹ năng, hành động…"
              className="flex h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd
              aria-hidden
              className="ml-auto hidden shrink-0 items-center gap-0.5 rounded-md border border-border/60 bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex"
            >
              {modKey} K
            </kbd>
          </div>

          <CommandList className="max-h-[360px] overflow-y-auto scrollbar-thin">
            <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
              Không tìm thấy kết quả phù hợp.
            </CommandEmpty>

            {showRecent && recentItems.length > 0 && (
              <>
                <CommandGroup heading="Gần đây">
                  {recentItems.map((item) => (
                    <PaletteItem
                      key={`recent-${item.id}`}
                      item={item}
                      value={`recent:${item.id}:${item.label}`}
                      onSelect={handleSelect}
                    />
                  ))}
                </CommandGroup>
                <CommandSeparator />
              </>
            )}

            <CommandGroup heading="Điều hướng">
              {navActions.map((a) => (
                <PaletteItem key={a.id} item={a} onSelect={handleSelect} />
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Dự án">
              {projectActions.map((a) => (
                <PaletteItem key={a.id} item={a} onSelect={handleSelect} />
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Kỹ năng">
              {skillActions.map((a) => (
                <PaletteItem key={a.id} item={a} onSelect={handleSelect} />
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Hành động">
              {actionItems.map((a) => (
                <PaletteItem key={a.id} item={a} onSelect={handleSelect} />
              ))}
            </CommandGroup>
          </CommandList>

          {/* Footer hint */}
          <div className="flex items-center justify-between gap-3 border-t border-border/60 bg-muted/30 px-3.5 py-2 text-[11px] text-muted-foreground">
            <span className="truncate">
              <span className="font-medium text-foreground/70">↑↓</span> di chuyển
              <span className="mx-1.5 opacity-40">·</span>
              <span className="font-medium text-foreground/70">↵</span> chọn
              <span className="mx-1.5 opacity-40">·</span>
              <span className="font-medium text-foreground/70">esc</span> đóng
            </span>
            <kbd
              aria-hidden
              className="shrink-0 rounded-md border border-border/60 bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
            >
              {modKey} K
            </kbd>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}

// ---- Sub-component for a single palette row -----------------------------

function PaletteItem({
  item,
  value,
  onSelect,
}: {
  item: ActionItem
  value?: string
  onSelect?: (item: ActionItem) => void
}) {
  const Icon = item.icon
  return (
    <CommandItem
      value={value ?? item.label}
      onSelect={() => onSelect?.(item)}
      className="group relative flex cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 text-sm outline-none select-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[selected=true]:[box-shadow:inset_2px_0_0_0_var(--primary)] data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
    >
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-data-[selected=true]:text-primary" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.hint ? (
        <span className="ml-2 max-w-[45%] shrink-0 truncate text-[11px] tabular-nums text-muted-foreground/70">
          {item.hint}
        </span>
      ) : null}
      <kbd
        aria-hidden
        className="ml-1 shrink-0 rounded border border-border/60 bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
      >
        ↵
      </kbd>
    </CommandItem>
  )
}
