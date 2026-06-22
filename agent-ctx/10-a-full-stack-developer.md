# Task 10-a — Onboarding Tour Widget

Agent: full-stack-developer
Task: Build first-time visitor onboarding tour for Data Analyst portfolio (4 steps highlighting Ctrl+K, Ctrl+B, ? shortcuts + closing celebration) with localStorage persistence + command palette entry to restart.

## Pre-work context loaded

Read from previous agents:
- `worklog.md` (879 lines, 16+ entries) — established patterns:
  - localStorage key naming: `portfolio:whats-new-seen`, `portfolio:command-palette-recent`, `portfolio:recent-cmd-items`, `portfolio:whats-new-visited`
  - Custom-event pattern: components listen on `window` for `open-command-palette`, `open-whats-new`, `open-keyboard-shortcuts`, `open-project-modal`, `whats-new-marked-read` etc.
  - shadcn/ui Dialog usage: `Dialog` + `DialogContent` + `DialogTitle` (sr-only when needed) + `DialogDescription`
  - Platform detection: `/Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)` → ⌘ vs Ctrl
  - `isTypingTarget()` helper used in keyboard-shortcuts-dialog + whats-new-button to skip when user is in INPUT/TEXTAREA/SELECT/contenteditable
  - framer-motion reveal: `initial={{opacity:0,y:24}} whileInView viewport={{once:true, margin:'-60px'}}`
  - `mounted` guard pattern: render `null` on server to avoid hydration mismatch with localStorage / navigator
- `command-palette.tsx` — uses `ActionItem[]` array with `id`/`label`/`hint`/`icon`/`run`. Group "Hành động" lives at the bottom. Adds "Phím tắt" entry already (hint `?`). Imports `Keyboard` from lucide-react. Need to add `Sparkles` import for new entry.
- `whats-new-button.tsx` — uses `STORAGE_KEY = 'portfolio:whats-new-seen'`, `VISIT_KEY = 'portfolio:whats-new-visited'`. Has `aria-label="Có gì mới? (Xem cập nhật) — Phím tắt Ctrl+B"` → matches selector `[aria-label*="gì mới"]`.
- `navbar.tsx` — Search button has `aria-label="Mở thanh tìm kiếm (Ctrl+K)"` → matches selector `[aria-label*="thanh tìm kiếm"]`. `header` element is the top-level wrapper (fixed top-0 z-50).
- `keyboard-shortcuts-dialog.tsx` — uses `Dialog` from shadcn, sr-only title pattern, `scroll-reveal-up` utility, `scrollbar-thin` class.
- `layout.tsx` — mounts global overlays inside `<ThemeProvider>`: Toaster, CommandPalette, KeyboardShortcutsDialog, WhatsNewSheet, CursorGlow, SideNavRail, ReadingProgress, ScrollMiniMap.
- `globals.css` utilities confirmed: `.glass`, `.text-gradient`, `.scroll-reveal-up`, `.shadow-glow-lg`, `.conic-accent`, `.bg-radial-fade`, `.card-spotlight`, `.hover-shimmer-underline`, `.live-dot`, `.hover-soft-ring`.

## Plan

1. Create `src/components/site/onboarding-tour.tsx` ('use client') — self-contained, single file.
   - localStorage key `portfolio:onboarding-completed` ('true' when finished)
   - On mount: if not completed, wait 1500ms then start tour at step 0
   - 4 content steps + 1 closing celebration step (5 total views; 4 dots + "Bước X/4" counter apply to content steps; closing step replaces dots with CheckCircle2 icon + hides counter)
   - Spotlight via box-shadow trick: spotlight div positioned over target with `box-shadow: 0 0 0 4px var(--primary), 0 0 0 9999px rgba(0,0,0,0.75)` + `pointer-events: auto` to capture clicks on target (stops propagation so click-outside handler on full-screen click-capture div fires only outside the target)
   - Full-screen click-capture div (z-[60], transparent for targeted steps / `bg-background/80 backdrop-blur-sm` for non-targeted steps) → onClick = skip
   - Tooltip (z-[62]) with `glass` class, `rounded-2xl border border-border/60 shadow-2xl`, `p-5 max-w-sm`
   - framer-motion AnimatePresence with `initial/animate/exit` per spec; respects prefers-reduced-motion (opacity-only when reduced)
   - Esc closes/skips tour; on Ctrl+K step, if palette opened from tour, Esc auto-advances instead
   - Focus trap: focus primary button on open; Tab/Shift+Tab cycle within tooltip
   - Listen for `restart-onboarding` event → clear localStorage + restart from step 0
   - Scroll target into view (smooth, block:center) before measuring rect; update rect on scroll/resize
   - Mobile responsive: `max-w-[calc(100vw-2rem)]`; fallback to bottom-center if no space

2. Modify `layout.tsx` — import OnboardingTour, mount next to KeyboardShortcutsDialog inside ThemeProvider.

3. Modify `command-palette.tsx` — add `Sparkles` to lucide imports; add new action item `{ id: 'restart-onboarding', label: 'Xem lại hướng dẫn', icon: Sparkles, run: () => window.dispatchEvent(new CustomEvent('restart-onboarding')) }` to `actionItems` array (group "Hành động").

4. Verify: `bun run lint` (0 errors), `tail -30 dev.log` (clean compile). No indigo/blue.

## Work in progress

## Completed

All deliverables done:

1. **Created** `src/components/site/onboarding-tour.tsx` ('use client', ~480 dòng, self-contained):
   - localStorage key `portfolio:onboarding-completed`
   - 4 content steps (welcome / Ctrl+K / Ctrl+B / ?) + 1 closing celebration
   - Spotlight via box-shadow trick (`0 0 0 4px var(--primary), 0 0 0 9999px rgba(0,0,0,0.75)`)
   - framer-motion AnimatePresence (respects prefers-reduced-motion)
   - Focus trap + Esc handling + Ctrl+K auto-advance on step 1
   - `restart-onboarding` event listener
   - `mounted` guard for SSR safety

2. **Modified** `src/app/layout.tsx`: mount `<OnboardingTour />` after `<KeyboardShortcutsDialog />`

3. **Modified** `src/components/site/command-palette.tsx`:
   - Added `Sparkles` to lucide imports
   - Added `handleRestartOnboarding` callback dispatching `restart-onboarding` event
   - Added "Xem lại hướng dẫn" entry to `actionItems` (group "Hành động")

4. **Verified**:
   - `bun run lint` PASS (0 errors, exit 0)
   - `npx tsc --noEmit` 0 errors in my 3 files (4 pre-existing errors in examples/ + skills/ unrelated)
   - `curl /` HTTP 200
   - dev.log clean: `✓ Compiled`, `GET / 200`, no runtime errors

5. **Appended** worklog.md (879 → 929 dòng) in exact format

## Notes
- Pre-existing `Download is not defined` errors in dev.log are stale (hero-section.tsx was refactored to use `<ResumeDownload>` by a previous agent — no longer an issue).
- Pre-existing tsc errors in `examples/websocket/`, `skills/image-edit/`, `skills/stock-analysis-skill/` are NOT related to this task.

