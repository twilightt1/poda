'use client'

import * as React from 'react'
import { Share2, Copy, Check, Link2, Twitter, Linkedin, Facebook } from 'lucide-react'
import { toast } from 'sonner'

import type { Project } from '@/lib/portfolio-data'
import { profile } from '@/lib/portfolio-data'

/**
 * Share widget for project modal — lets visitors copy a deep-link URL
 * (e.g. `/#projects?project=p1`) that, when opened, dispatches the
 * `open-project-modal` event to auto-open the project detail.
 *
 * Compact dropdown with Copy Link + social share buttons (Twitter, LinkedIn,
 * Facebook). All Vietnamese copy. Toast feedback on copy success.
 */
export function ProjectShare({ project }: { project: Project }) {
  const [open, setOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const ref = React.useRef<HTMLDivElement | null>(null)

  // Build the deep-link URL — `#projects` ensures the projects section is
  // scrolled into view, and the `?project=p1` query triggers the modal.
  const shareUrl = React.useMemo(() => {
    if (typeof window === 'undefined') return `/#projects?project=${project.id}`
    const url = new URL(window.location.href)
    url.hash = 'projects'
    url.searchParams.set('project', project.id)
    return url.toString()
  }, [project.id])

  const shareText = React.useMemo(() => {
    return `Dự án "${project.title}" của ${profile.name} — ${project.summary}`
  }, [project.title, project.summary])

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Đã sao chép liên kết dự án vào clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Không thể sao chép. Vui lòng thử lại.')
    }
  }, [shareUrl])

  const openSocial = React.useCallback(
    (platform: 'twitter' | 'linkedin' | 'facebook') => {
      const encodedUrl = encodeURIComponent(shareUrl)
      const encodedText = encodeURIComponent(shareText)
      const urls: Record<typeof platform, string> = {
        twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      }
      window.open(urls[platform], '_blank', 'noopener,noreferrer,width=640,height=540')
      setOpen(false)
    },
    [shareUrl, shareText]
  )

  // Close on outside click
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

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-primary/40 hover:bg-primary/8 hover:text-primary hover-soft-ring"
        aria-label="Chia sẻ dự án"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Share2 className="h-4 w-4" />
        Chia sẻ
      </button>

      {open && (
        <div
          role="menu"
          className="absolute bottom-full right-0 z-50 mb-2 w-56 rounded-xl border border-border/60 bg-popover p-2 shadow-2xl"
        >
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

          {/* Preview URL at the bottom */}
          <div className="mt-1.5 border-t border-border/60 pt-1.5">
            <p className="truncate rounded-md bg-muted/50 px-2 py-1.5 text-[10px] font-mono text-muted-foreground" title={shareUrl}>
              {shareUrl.replace(/^https?:\/\/[^/]+/, '')}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * On mount, check for `?project=<id>` in the URL and dispatch the
 * `open-project-modal` event so the projects section opens the modal.
 * Used by the page-level integration to support deep-linking.
 */
export function useProjectDeepLink() {
  React.useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const projectId = params.get('project')
    if (!projectId) return

    // Wait for projects section to be ready, then scroll + dispatch
    const t = window.setTimeout(() => {
      const el = document.getElementById('projects')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      // Slight extra delay to let the scroll happen before opening modal
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent<string>('open-project-modal', { detail: projectId })
        )
        // Clean the URL so a refresh doesn't re-open the modal
        const url = new URL(window.location.href)
        url.searchParams.delete('project')
        window.history.replaceState({}, '', url.toString())
      }, 400)
    }, 600)

    return () => window.clearTimeout(t)
  }, [])
}
