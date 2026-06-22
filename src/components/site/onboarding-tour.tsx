'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Sparkles,
  Search,
  Bell,
  Keyboard,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'portfolio:onboarding-completed'
const RESTART_EVENT = 'restart-onboarding'

// ---- Step model -------------------------------------------------------------

type ContentStep = {
  id: string
  /** CSS selector for the element to highlight. Empty = centered (no spotlight). */
  targetSelector?: string
  title: string
  body: string
  icon: LucideIcon
  /**
   * Keyboard hint keys to render as <kbd> elements.
   * The literal `'mod'` is replaced with ⌘ on Mac, Ctrl elsewhere.
   */
  kbdKeys?: string[]
}

const CONTENT_STEPS: ContentStep[] = [
  {
    id: 'welcome',
    title: 'Chào mừng đến portfolio của Minh Anh!',
    body: 'Để bạn khám phá dễ dàng hơn, đây là 3 phím tắt hữu ích.',
    icon: Sparkles,
  },
  {
    id: 'command-palette',
    targetSelector: '[aria-label*="thanh tìm kiếm"]',
    title: 'Tìm nhanh với Command Palette',
    body: 'Nhấn Ctrl+K (⌘+K trên Mac) để mở Command Palette — tìm nhanh section, project, hoặc lệnh.',
    icon: Search,
    kbdKeys: ['mod', 'K'],
  },
  {
    id: 'whats-new',
    targetSelector: '[aria-label*="gì mới"]',
    title: 'Theo dõi cập nhật mới nhất',
    body: 'Nhấn Ctrl+B để xem nhật ký cập nhật mới nhất của portfolio.',
    icon: Bell,
    kbdKeys: ['mod', 'B'],
  },
  {
    id: 'keyboard-shortcuts',
    targetSelector: 'header',
    title: 'Toàn bộ phím tắt',
    body: 'Nhấn phím ? bất cứ lúc nào (ngoại trừ khi đang gõ) để xem toàn bộ phím tắt.',
    icon: Keyboard,
    kbdKeys: ['?'],
  },
]

const TOTAL_CONTENT_STEPS = CONTENT_STEPS.length // 4
const CLOSING_INDEX = TOTAL_CONTENT_STEPS // index 4 → closing celebration view

const START_DELAY_MS = 1500
const SCROLL_SETTLE_MS = 320
const AUTO_ADVANCE_MS = 1500
const TOOLTIP_GAP_PX = 16
const VIEWPORT_EDGE_PADDING_PX = 16

// ---- Helpers ----------------------------------------------------------------

function detectMac(): boolean {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
}

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function formatKbdKey(key: string, isMac: boolean): string {
  if (key === 'mod') return isMac ? '⌘' : 'Ctrl'
  return key
}

type TooltipPlacement = 'above' | 'below' | 'center'

type Placement = {
  placement: TooltipPlacement
  top: number
  left: number
  transform: string
}

function computePlacement(rect: DOMRect | null): Placement {
  if (!rect) {
    return {
      placement: 'center',
      top: window.innerHeight / 2,
      left: window.innerWidth / 2,
      transform: 'translate(-50%, -50%)',
    }
  }

  const viewportW = window.innerWidth
  const viewportH = window.innerHeight
  const spaceAbove = rect.top
  const spaceBelow = viewportH - rect.bottom
  // Need ~220px of clear space to place the tooltip on that side.
  const minSpace = 220

  let placement: TooltipPlacement
  if (spaceAbove >= minSpace && spaceAbove >= spaceBelow) {
    placement = 'above'
  } else if (spaceBelow >= minSpace) {
    placement = 'below'
  } else if (spaceAbove >= spaceBelow && spaceAbove > 120) {
    placement = 'above'
  } else if (spaceBelow > 120) {
    placement = 'below'
  } else {
    // Not enough room on either side — fall back to bottom-center of viewport.
    return {
      placement: 'center',
      top: viewportH - VIEWPORT_EDGE_PADDING_PX,
      left: viewportW / 2,
      transform: 'translate(-50%, -100%)',
    }
  }

  // Horizontal: center on the target, clamped to viewport edges.
  const halfTooltip = 200 // approx half of max-width (384px) — used only for clamping
  let left = rect.left + rect.width / 2
  const minLeft = halfTooltip + VIEWPORT_EDGE_PADDING_PX
  const maxLeft = viewportW - halfTooltip - VIEWPORT_EDGE_PADDING_PX
  left = Math.max(minLeft, Math.min(left, maxLeft))

  const top =
    placement === 'above' ? rect.top - TOOLTIP_GAP_PX : rect.bottom + TOOLTIP_GAP_PX
  const transform =
    placement === 'above'
      ? 'translate(-50%, -100%)'
      : 'translate(-50%, 0)'

  return { placement, top, left, transform }
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  const selector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  const nodes = container.querySelectorAll<HTMLElement>(selector)
  return Array.from(nodes).filter(
    (el) => el.offsetParent !== null || el.getClientRects().length > 0,
  )
}

// ---- Component ---------------------------------------------------------------

export function OnboardingTour() {
  const [mounted, setMounted] = React.useState(false)
  const [isOpen, setIsOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [targetRect, setTargetRect] = React.useState<DOMRect | null>(null)
  const [isMac, setIsMac] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  const tooltipRef = React.useRef<HTMLDivElement | null>(null)
  const previouslyFocusedRef = React.useRef<HTMLElement | null>(null)
  const paletteOpenedFromTourRef = React.useRef(false)
  const autoAdvanceTimerRef = React.useRef<number | null>(null)
  const startTimerRef = React.useRef<number | null>(null)
  const scrollSettleTimerRef = React.useRef<number | null>(null)

  // ---- Actions (defined first so effects can reference them) ----------------
  const markCompleted = React.useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // ignore
    }
  }, [])

  const clearAutoAdvance = React.useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current)
      autoAdvanceTimerRef.current = null
    }
    paletteOpenedFromTourRef.current = false
  }, [])

  const handleNext = React.useCallback(() => {
    clearAutoAdvance()
    setActiveIndex((i) => {
      if (i >= CLOSING_INDEX) return i
      return i + 1
    })
  }, [clearAutoAdvance])

  const handlePrev = React.useCallback(() => {
    clearAutoAdvance()
    setActiveIndex((i) => Math.max(0, i - 1))
  }, [clearAutoAdvance])

  const handleClose = React.useCallback(() => {
    clearAutoAdvance()
    setIsOpen(false)
  }, [clearAutoAdvance])

  const handleSkip = React.useCallback(() => {
    markCompleted()
    handleClose()
  }, [markCompleted, handleClose])

  const handleComplete = React.useCallback(() => {
    markCompleted()
    handleClose()
  }, [markCompleted, handleClose])

  const handleRestart = React.useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    clearAutoAdvance()
    setActiveIndex(0)
  }, [clearAutoAdvance])

  // ---- Mount: detect platform / motion preference + start tour if first visit
  React.useEffect(() => {
    setMounted(true)
    setIsMac(detectMac())
    setReducedMotion(detectReducedMotion())

    let shouldStart = false
    try {
      const completed = window.localStorage.getItem(STORAGE_KEY)
      if (completed !== 'true') shouldStart = true
    } catch {
      // localStorage unavailable — skip auto-start
    }

    if (shouldStart) {
      startTimerRef.current = window.setTimeout(() => {
        setIsOpen(true)
        setActiveIndex(0)
      }, START_DELAY_MS)
    }

    return () => {
      if (startTimerRef.current !== null) {
        window.clearTimeout(startTimerRef.current)
        startTimerRef.current = null
      }
    }
  }, [])

  // ---- Listen for restart event (from command palette entry)
  React.useEffect(() => {
    const onRestart = () => {
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {
        // ignore
      }
      if (startTimerRef.current !== null) {
        window.clearTimeout(startTimerRef.current)
        startTimerRef.current = null
      }
      clearAutoAdvance()
      setActiveIndex(0)
      setIsOpen(true)
    }
    window.addEventListener(RESTART_EVENT, onRestart)
    return () => window.removeEventListener(RESTART_EVENT, onRestart)
  }, [clearAutoAdvance])

  // ---- When step changes: scroll target into view + measure rect
  React.useEffect(() => {
    if (!isOpen) {
      setTargetRect(null)
      return
    }

    // Closing step has no target.
    if (activeIndex >= TOTAL_CONTENT_STEPS) {
      setTargetRect(null)
      return
    }

    const step = CONTENT_STEPS[activeIndex]
    if (!step.targetSelector) {
      setTargetRect(null)
      return
    }

    const el = document.querySelector<HTMLElement>(step.targetSelector)
    if (!el) {
      setTargetRect(null)
      return
    }

    // Scroll the target into view first so we can measure its final rect.
    el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' })

    // Wait for smooth scroll to settle, then measure.
    scrollSettleTimerRef.current = window.setTimeout(() => {
      setTargetRect(el.getBoundingClientRect())
    }, SCROLL_SETTLE_MS)

    // Live-update the rect on scroll / resize so the spotlight tracks the
    // target while the page is still moving.
    const update = () => {
      setTargetRect(el.getBoundingClientRect())
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current)
        scrollSettleTimerRef.current = null
      }
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [activeIndex, isOpen])

  // ---- Focus management + keyboard shortcuts (Esc / Tab / Ctrl+K)
  React.useEffect(() => {
    if (!isOpen) {
      // Restore focus on close.
      if (
        previouslyFocusedRef.current &&
        document.contains(previouslyFocusedRef.current)
      ) {
        previouslyFocusedRef.current.focus()
        previouslyFocusedRef.current = null
      }
      return
    }

    // Store previously focused element + move focus into tooltip.
    if (!previouslyFocusedRef.current) {
      previouslyFocusedRef.current = document.activeElement as HTMLElement | null
    }
    // Focus the tooltip's primary action after the next paint.
    const raf = window.requestAnimationFrame(() => {
      const tooltip = tooltipRef.current
      if (!tooltip) return
      const focusables = getFocusable(tooltip)
      if (focusables.length > 0) {
        focusables[0].focus()
      } else {
        tooltip.focus()
      }
    })

    const onKeyDown = (e: KeyboardEvent) => {
      // Escape: close tour — but on the Ctrl+K step, if the palette was opened
      // from the tour, Escape auto-advances instead. We do NOT stop
      // propagation so the palette's own Escape handler still closes it.
      if (e.key === 'Escape') {
        if (activeIndex === 1 && paletteOpenedFromTourRef.current) {
          e.preventDefault()
          clearAutoAdvance()
          handleNext()
          return
        }
        e.preventDefault()
        handleSkip()
        return
      }

      // Ctrl+K / Cmd+K on the Command Palette step: let the global palette
      // listener open it, then arm an auto-advance timer.
      if (
        activeIndex === 1 &&
        (e.key === 'k' || e.key === 'K') &&
        (e.metaKey || e.ctrlKey)
      ) {
        paletteOpenedFromTourRef.current = true
        if (autoAdvanceTimerRef.current !== null) {
          window.clearTimeout(autoAdvanceTimerRef.current)
        }
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          clearAutoAdvance()
          handleNext()
        }, AUTO_ADVANCE_MS)
        return
      }

      // Focus trap: Tab / Shift+Tab cycle within the tooltip.
      if (e.key === 'Tab') {
        const tooltip = tooltipRef.current
        if (!tooltip) return
        const focusables = getFocusable(tooltip)
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !tooltip.contains(document.activeElement)
          ) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (
            document.activeElement === last ||
            !tooltip.contains(document.activeElement)
          ) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKeyDown, true)
    }
  }, [isOpen, activeIndex, handleNext, handleSkip, clearAutoAdvance])

  // ---- Cleanup timers on unmount
  React.useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current)
      }
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current)
      }
    }
  }, [])

  // Avoid SSR / hydration mismatch.
  if (!mounted) return null

  const isClosing = activeIndex >= CLOSING_INDEX
  const currentStep: ContentStep | null = isClosing
    ? null
    : CONTENT_STEPS[activeIndex]
  const placement = computePlacement(targetRect)

  return (
    <AnimatePresence>
      {isOpen && (
        <TourOverlay
          isClosing={isClosing}
          step={currentStep}
          placement={placement}
          targetRect={targetRect}
          isMac={isMac}
          reducedMotion={reducedMotion}
          activeIndex={activeIndex}
          tooltipRef={tooltipRef}
          onNext={handleNext}
          onPrev={handlePrev}
          onSkip={handleSkip}
          onComplete={handleComplete}
          onRestart={handleRestart}
        />
      )}
    </AnimatePresence>
  )
}

// ---- Overlay sub-component --------------------------------------------------

type TourOverlayProps = {
  isClosing: boolean
  step: ContentStep | null
  placement: Placement
  targetRect: DOMRect | null
  isMac: boolean
  reducedMotion: boolean
  activeIndex: number
  tooltipRef: React.RefObject<HTMLDivElement | null>
  onNext: () => void
  onPrev: () => void
  onSkip: () => void
  onComplete: () => void
  onRestart: () => void
}

function TourOverlay({
  isClosing,
  step,
  placement,
  targetRect,
  isMac,
  reducedMotion,
  activeIndex,
  tooltipRef,
  onNext,
  onPrev,
  onSkip,
  onComplete,
  onRestart,
}: TourOverlayProps) {
  const hasSpotlight = Boolean(targetRect)
  const isLastContentStep = activeIndex === TOTAL_CONTENT_STEPS - 1
  const StepIcon = isClosing ? CheckCircle2 : step?.icon ?? Sparkles

  // Tooltip animation variants — respect prefers-reduced-motion.
  const motionVariants = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, y: 8, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -8, scale: 0.96 },
      }

  return (
    <>
      {/* ---- Click-capture backdrop ----
          For non-targeted steps (welcome + closing): a translucent backdrop
          with bg-background/80 + backdrop-blur.
          For targeted steps: a transparent full-screen layer; the visual dim
          comes from the spotlight div's box-shadow below.
          Clicking this layer (outside the tooltip) skips the tour. */}
      <div
        onClick={onSkip}
        className={
          hasSpotlight
            ? 'fixed inset-0 z-[60] cursor-default'
            : 'fixed inset-0 z-[60] cursor-default bg-background/80 backdrop-blur-sm'
        }
        aria-hidden
      />

      {/* ---- Spotlight (only for targeted steps) ----
          A div positioned exactly over the target with a huge box-shadow that
          dims everything outside the target. pointer-events: auto so clicks on
          the target area do NOT bubble to the click-capture layer (we stop
          propagation) — this lets the user click the actual target if needed
          without skipping the tour. */}
      {hasSpotlight && targetRect && (
        <div
          aria-hidden
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            left: targetRect.left,
            top: targetRect.top,
            width: targetRect.width,
            height: targetRect.height,
            borderRadius: '0.75rem',
            boxShadow:
              '0 0 0 4px var(--primary), 0 0 0 9999px rgba(0, 0, 0, 0.75)',
            pointerEvents: 'auto',
          }}
          className="z-[61] transition-all duration-200 ease-out"
        />
      )}

      {/* ---- Tooltip ----
          Outer wrapper handles positioning (transform for centering); inner
          motion.div handles enter/exit animation (y/scale/opacity) without
          conflicting with the positioning transform. */}
      <div
        style={{
          position: 'fixed',
          top: placement.top,
          left: placement.left,
          transform: placement.transform,
          zIndex: 62,
          pointerEvents: 'none',
        }}
      >
        <motion.div
          key={isClosing ? 'closing' : step?.id ?? 'step'}
          ref={tooltipRef}
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn sử dụng"
          tabIndex={-1}
          initial={motionVariants.initial}
          animate={motionVariants.animate}
          exit={motionVariants.exit}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{ pointerEvents: 'auto', maxWidth: 'min(384px, calc(100vw - 2rem))' }}
          className="glass flex flex-col gap-3 rounded-2xl border border-border/60 p-5 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {/* Top row: step icon + title (left) + skip button (right) */}
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <StepIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold leading-tight text-foreground">
                {isClosing ? 'Bạn đã sẵn sàng!' : step?.title}
              </h2>
              {!isClosing && (
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {step?.body}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onSkip}
              aria-label="Bỏ qua hướng dẫn"
              className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Closing step body (richer than the content step body) */}
          {isClosing && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Bạn đã nắm được 3 phím tắt chính: Command Palette, nhật ký cập
              nhật và bảng phím tắt. Giờ thì tự do khám phá portfolio thôi!
            </p>
          )}

          {/* Keyboard hint (content steps only, when kbdKeys is set) */}
          {!isClosing && step?.kbdKeys && step.kbdKeys.length > 0 && (
            <div className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted/40 px-3 py-2">
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Phím tắt
              </span>
              <span className="ml-auto flex items-center gap-1">
                {step.kbdKeys.map((k, i) => (
                  <React.Fragment key={`${k}-${i}`}>
                    {i > 0 && (
                      <span className="text-xs text-muted-foreground">+</span>
                    )}
                    <kbd className="inline-flex min-w-[28px] items-center justify-center rounded-md border border-border bg-background px-2 py-1 font-mono text-xs font-semibold text-foreground shadow-sm">
                      {formatKbdKey(k, isMac)}
                    </kbd>
                  </React.Fragment>
                ))}
              </span>
            </div>
          )}

          {/* Step indicator dots + counter (content steps only) */}
          {!isClosing && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden>
                {Array.from({ length: TOTAL_CONTENT_STEPS }, (_, i) => (
                  <span
                    key={i}
                    className={
                      'h-1.5 rounded-full transition-all duration-300 ' +
                      (i === activeIndex
                        ? 'w-6 bg-primary'
                        : i < activeIndex
                          ? 'w-1.5 bg-primary/50'
                          : 'w-1.5 bg-muted-foreground/40')
                    }
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium tabular-nums text-muted-foreground">
                Bước {activeIndex + 1}/{TOTAL_CONTENT_STEPS}
              </span>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center gap-2">
            {!isClosing && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onPrev}
                disabled={activeIndex === 0}
                className="gap-1.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Trước
              </Button>
            )}

            {isClosing ? (
              <>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={onRestart}
                  className="ml-auto px-2 text-xs text-muted-foreground"
                >
                  Xem lại tour
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={onComplete}
                  className="gap-1.5"
                >
                  Khám phá ngay
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </>
            ) : (
              <Button
                type="button"
                size="sm"
                onClick={onNext}
                className="ml-auto gap-1.5"
              >
                {isLastContentStep ? 'Hoàn thành' : 'Tiếp'}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </>
  )
}
