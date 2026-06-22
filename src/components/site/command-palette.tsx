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
import { navItems, profile, type NavItem } from '@/lib/portfolio-data'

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

type ActionItem = {
  id: string
  label: string
  hint?: string
  icon: LucideIcon
  run: () => void | Promise<void>
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  // Detect platform for the kbd hint (⌘ on Mac, Ctrl elsewhere).
  const [isMac, setIsMac] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    setIsMac(
      typeof navigator !== 'undefined' &&
        /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
    )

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
      close()
    },
    [close]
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
    close()
  }, [close])

  const handleMailto = React.useCallback(() => {
    window.location.href = `mailto:${profile.email}`
    close()
  }, [close])

  const handleToggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
    close()
  }, [resolvedTheme, setTheme, close])

  const handleScrollTop = React.useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    close()
  }, [close])

  const navActions: ActionItem[] = React.useMemo(
    () =>
      navItems.map((item: NavItem, i) => ({
        id: `nav-${item.href}`,
        label: item.label,
        hint: `0${i + 1}`,
        icon: navIconByHref[item.href] ?? Home,
        run: () => scrollToSection(item.href),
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
    ],
    [resolvedTheme, handleCopyEmail, handleMailto, handleToggleTheme, handleScrollTop]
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

        <Command className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-1.5 [&_[cmdk-group]]:py-1">
          {/* Search input with Search icon + kbd hint */}
          <div
            data-slot="command-input-wrapper"
            className="flex h-12 items-center gap-2.5 border-b border-border/60 px-3.5"
          >
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <CommandPrimitive.Input
              data-slot="command-input"
              placeholder="Tìm điều hướng hoặc hành động…"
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

            <CommandGroup heading="Điều hướng">
              {navActions.map((a) => (
                <PaletteItem key={a.id} item={a} />
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Hành động">
              {actionItems.map((a) => (
                <PaletteItem key={a.id} item={a} />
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

function PaletteItem({ item }: { item: ActionItem }) {
  const Icon = item.icon
  return (
    <CommandItem
      value={item.label}
      onSelect={() => {
        void item.run()
      }}
      className="group relative flex cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 text-sm outline-none select-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[selected=true]:[box-shadow:inset_2px_0_0_0_var(--primary)] data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
    >
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-data-[selected=true]:text-primary" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.hint ? (
        <span className="text-[11px] tabular-nums text-muted-foreground/70">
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
