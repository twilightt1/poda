'use client'

import * as React from 'react'
import Link from 'next/link'
import { BarChart3, Linkedin, Github, Twitter, Mail, ArrowUp, Clock, MapPin, Sparkles } from 'lucide-react'

import { profile, navItems, stats } from '@/lib/portfolio-data'
import { SharePortfolio } from '@/components/site/share-portfolio'

/** Live local time clock (Asia/Saigon). Updates every second, client-only. */
function LiveClock() {
  const [time, setTime] = React.useState<string>('')
  React.useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
          timeZone: 'Asia/Ho_Chi_Minh',
        })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time || '--:--:--'}
    </span>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/60 bg-card/40">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" aria-hidden />
      <div
        className="absolute -bottom-20 left-1/2 -z-10 h-40 w-[60%] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top: status strip */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-border/60 bg-background/50 px-5 py-4 backdrop-blur sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="text-sm font-medium">{profile.availability}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span className="uppercase tracking-wide">Giờ địa phương</span>
              <LiveClock />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="#home" className="group inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
                <BarChart3 className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold">{profile.name}</span>
                <span className="text-[11px] text-muted-foreground">{profile.role}</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.bioShort}
            </p>
            <div className="mt-4 flex gap-2">
              {[
                { icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn' },
                { icon: Github, href: profile.social.github, label: 'GitHub' },
                { icon: Twitter, href: profile.social.twitter, label: 'Twitter' },
                { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-md"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-sm font-semibold">Điều hướng</p>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold">Liên hệ</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-primary">
                  {profile.email}
                </a>
              </li>
              <li className="tabular-nums">{profile.phone}</li>
              <li>{profile.location}</li>
            </ul>
          </div>

          {/* Quick stats */}
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Số liệu nổi bật
            </p>
            <ul className="mt-3 space-y-2.5">
              {stats.slice(0, 3).map((s) => (
                <li key={s.label} className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">{s.label}</span>
                  <span className="font-semibold tabular-nums text-primary">
                    {s.value}
                    {s.suffix}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {year} {profile.name}. Thiết kế & xây dựng với Next.js, Tailwind CSS & Recharts.
          </p>
          <div className="flex items-center gap-3">
            <SharePortfolio variant="pill" />
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-md"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Về đầu trang
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
