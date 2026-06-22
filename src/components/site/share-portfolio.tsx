'use client'

import * as React from 'react'
import {
  Share2,
  Check,
  Link2,
  Twitter,
  Linkedin,
  Facebook,
  Mail,
} from 'lucide-react'
import { toast } from 'sonner'

import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

/**
 * Share-this-portfolio widget.
 *
 * Unlike `ProjectShare` (which deep-links to a specific project modal),
 * this shares the *whole portfolio* URL — useful in the footer or navbar.
 *
 * Compact dropdown with Copy Link + social share buttons (Twitter, LinkedIn,
 * Facebook, Email). All Vietnamese copy. Toast feedback on copy success.
 *
 * Variant `icon` renders only an icon button (for navbar);
 * variant `pill` renders a pill button with label (for footer).
 */
export function SharePortfolio({
  variant = 'pill',
  className,
}: {
  variant?: 'icon' | 'pill'
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const ref = React.useRef<HTMLDivElement | null>(null)

  // Build the share URL — prefer window.location, fall back to OG url.
  const shareUrl = React.useMemo(() => {
    if (typeof window === 'undefined') {
      return 'https://portfolio.dataviz.dev'
    }
    return window.location.href.split('#')[0].split('?')[0]
  }, [])

  const shareText = React.useMemo(() => {
    return `Portfolio của ${profile.name} — ${profile.role}. ${profile.bioShort}`
  }, [])

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Đã sao chép liên kết portfolio vào clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Không thể sao chép. Vui lòng thử lại.')
    }
  }, [shareUrl])

  const openSocial = React.useCallback(
    (platform: 'twitter' | 'linkedin' | 'facebook' | 'email') => {
      const encodedUrl = encodeURIComponent(shareUrl)
      const encodedText = encodeURIComponent(shareText)
      const urls: Record<typeof platform, string> = {
        twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        email: `mailto:?subject=${encodeURIComponent(
          `Portfolio của ${profile.name}`
        )}&body=${encodedText}%0A%0A${encodedUrl}`,
      }
      if (platform === 'email') {
        window.location.href = urls[platform]
      } else {
        window.open(urls[platform], '_blank', 'noopener,noreferrer,width=640,height=540')
      }
      setOpen(false)
    },
    [shareUrl, shareText]
  )

  // Close on outside click + Esc
  React.useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  const triggerClasses =
    variant === 'icon'
      ? 'flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-md hover-soft-ring'
      : 'inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/8 hover:text-primary hover:shadow-md hover-soft-ring'

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={triggerClasses}
        aria-label="Chia sẻ portfolio"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Share2 className="h-4 w-4" />
        {variant === 'pill' && <span>Chia sẻ</span>}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute bottom-full right-0 z-50 mb-2 w-60 overflow-hidden rounded-xl border border-border/60 bg-popover p-2 shadow-2xl scroll-reveal-up"
        >
          {/* Header */}
          <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Chia sẻ portfolio
          </p>

          {/* Copy link button — primary action */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            role="menuitem"
          >
            {copied ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Link2 className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="flex-1 text-left">
              {copied ? 'Đã sao chép!' : 'Sao chép liên kết'}
            </span>
          </button>

          {/* Divider */}
          <div className="my-1.5 h-px bg-border/60" />

          {/* Social share buttons */}
          <button
            type="button"
            onClick={() => openSocial('twitter')}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            role="menuitem"
          >
            <Twitter className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-left">Chia sẻ lên Twitter</span>
          </button>
          <button
            type="button"
            onClick={() => openSocial('linkedin')}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            role="menuitem"
          >
            <Linkedin className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-left">Chia sẻ lên LinkedIn</span>
          </button>
          <button
            type="button"
            onClick={() => openSocial('facebook')}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            role="menuitem"
          >
            <Facebook className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-left">Chia sẻ lên Facebook</span>
          </button>
          <button
            type="button"
            onClick={() => openSocial('email')}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            role="menuitem"
          >
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-left">Gửi qua Email</span>
          </button>

          {/* Preview URL at the bottom */}
          <div className="mt-1.5 border-t border-border/60 pt-1.5">
            <p
              className="truncate rounded-md bg-muted/50 px-2 py-1.5 text-[10px] font-mono text-muted-foreground"
              title={shareUrl}
            >
              {shareUrl.replace(/^https?:\/\/[^/]+/, '')}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
