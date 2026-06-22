'use client'

import * as React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X, BarChart3, Search } from 'lucide-react'

import { cn } from '@/lib/utils'
import { navItems, profile } from '@/lib/portfolio-data'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { WhatsNewButton } from '@/components/site/whats-new-button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from '@/components/ui/sheet'

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const sectionIds = React.useMemo(() => navItems.map((n) => n.href.replace('#', '')), [])
  const activeId = useScrollSpy(sectionIds, 80)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Điều hướng chính"
      >
        <Link
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label={`${profile.name} - về đầu trang`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <BarChart3 className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
            <span className="text-[11px] text-muted-foreground">{profile.role}</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.href.replace('#', '')
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsNewButton />
          <Button
            variant="ghost"
            size="icon"
            className="hidden h-9 w-9 rounded-full border border-border/60 bg-background/60 backdrop-blur transition-colors hover:bg-accent sm:inline-flex"
            aria-label="Mở thanh tìm kiếm (Ctrl+K)"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('open-command-palette'))
            }
          >
            <Search className="h-[1.1rem] w-[1.1rem]" />
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex hover-soft-ring">
            <a href="#contact">Liên hệ</a>
          </Button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Mở menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <SheetTitle className="sr-only">Menu điều hướng</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-border/60 px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <BarChart3 className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">{profile.name}</span>
                  </div>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" aria-label="Đóng menu">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>
                </div>
                <ul className="flex flex-col gap-1 px-4 py-4">
                  {navItems.map((item, i) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            'flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                            activeId === item.href.replace('#', '')
                              ? 'bg-accent text-accent-foreground'
                              : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                          )}
                        >
                          <span>{item.label}</span>
                          <span className="text-xs tabular-nums text-muted-foreground/70">
                            0{i + 1}
                          </span>
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto border-t border-border/60 p-6">
                  <Button asChild className="w-full">
                    <a href="#contact" onClick={() => setMobileOpen(false)}>
                      Liên hệ với tôi
                    </a>
                  </Button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    {profile.email}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Scroll progress bar */}
      <ScrollProgress />
    </header>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = React.useState(0)
  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop
      const height = h.scrollHeight - h.clientHeight
      setProgress(height > 0 ? (scrolled / height) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="h-0.5 w-full bg-transparent" aria-hidden>
      <div
        className="h-full bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
