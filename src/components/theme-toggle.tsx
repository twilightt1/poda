'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === 'dark'
  // Stable label until mounted to avoid SSR/client hydration mismatch
  // (resolvedTheme is undefined on server, defined on client after mount)
  const ariaLabelText = mounted
    ? isDark
      ? 'Chuyển sang chế độ sáng'
      : 'Chuyển sang chế độ tối'
    : 'Đổi chủ đề'

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={ariaLabelText}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative h-9 w-9 rounded-full border border-border/60 bg-background/60 backdrop-blur transition-colors hover:bg-accent"
    >
      <Sun className="h-[1.15rem] w-[1.15rem] rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.15rem] w-[1.15rem] rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100" />
      {mounted ? null : <span className="sr-only">Đang tải chủ đề</span>}
    </Button>
  )
}
