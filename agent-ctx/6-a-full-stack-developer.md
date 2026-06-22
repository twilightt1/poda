# Task 6-a — full-stack-developer (Lazy-load chart sections + Resume download)

## What I was asked to do
1. Wrap the chart-heavy `ShowcaseSection` and `PlaygroundSection` in a Client
   Component so they can be lazy-loaded with `next/dynamic` + `ssr: false`
   (forbidden inside the Server Component `page.tsx` in Next.js 16).
2. Add a "Tải CV" button that opens a print-friendly A4 resume (built from
   `profile`, `experiences`, `skillCategories`, `projects`, `certifications`)
   in a new window and auto-triggers `window.print()` — wired into the hero.

## Files I touched
- `src/components/site/lazy-section.tsx` — NEW Client Component.
  - `LazyShowcase` and `LazyPlayground` use `next/dynamic` with `ssr: false`
    + a Tailwind skeleton (`h-96 animate-pulse bg-muted/30 rounded-2xl` with a
    `Loader2` spinner + "Đang tải biểu đồ…" label) as the loading fallback.
  - Each wrapper renders the existing `section-divider` div before the
    lazy section, matching the page.tsx pattern.
- `src/components/site/resume-download.tsx` — NEW Client Component.
  - `ResumeDownload({ variant, size, className })` (typed via
    `Pick<React.ComponentProps<typeof Button>, ...>` — no `any`).
  - On click: `window.open('', '_blank', 'noopener,noreferrer,...')`, writes
    a complete HTML document (DOCTYPE + `<html lang="vi">` + A4 print CSS),
    then `document.close()`. Inline `<script>` calls `window.print()` after
    `load` (250ms delay) — handles both `complete` and post-load states.
  - Sections: Header (name, role, email/phone/location, availability),
    "Tóm tắt" (bioShort), "Kỹ năng" (categories × skills with % level),
    "Kinh nghiệm làm việc" (role, company, period, location, description,
    achievements), "Dự án tiêu biểu" (top 6: title, category badge, period,
    summary, metrics), "Học vấn & Chứng chỉ".
  - `Loader2` spinner while `loading`, `Download` icon + "Tải CV" label.
  - `toast.success` on success, `toast.error` on pop-up blocked / failure.
  - All injected strings pass through an `esc()` HTML-escape helper.
  - Pop-up-blocker detection (`!win`) handled gracefully.
- `src/app/page.tsx` — replaced direct imports of `ShowcaseSection` /
  `PlaygroundSection` with `LazyShowcase`, `LazyPlayground`; removed the two
  redundant `<div className="section-divider ..." />` divs that preceded
  them (the wrappers include their own). All other sections unchanged.
- `src/components/sections/hero-section.tsx` — replaced the `<Button asChild>
  <a href={profile.resumeUrl}>…<Download/> Tải CV</a></Button>` block inside
  the existing `<Magnetic strength={0.25}>` wrapper with
  `<ResumeDownload variant="outline" size="lg" />` (preserving variant/size
  exactly), and removed the now-unused `Download` import from lucide-react.

## Why this works (no SSR errors)
- `next/dynamic` with `ssr: false` is only callable from Client Components
  in Next.js 16. `lazy-section.tsx` starts with `'use client'`, so the
  restriction is satisfied; `page.tsx` stays a Server Component and merely
  imports the named exports.
- The lazy-loaded modules resolve to named exports (`ShowcaseSection`,
  `PlaygroundSection`) via `.then((m) => m.ShowcaseSection)` — both target
  files already declare `export function ShowcaseSection()` /
  `export function PlaygroundSection()`.
- The loading skeleton returns a static placeholder so there is no
  hydration mismatch.

## Quality gates
- `bun run lint` — 0 errors / 0 warnings after all changes.
- `tail /home/z/my-project/dev.log` — after the edit, `GET /` returned `200`
  (766ms then 276ms). The earlier `ReferenceError: Download is not defined`
  in the log was the transient state during Fast Refresh between the
  import-edit and the JSX-edit; the final compile is clean.
- TypeScript strict: all props typed, no `any`.
- Visual parity in hero: same `variant="outline"` + `size="lg"` + same
  `Download` icon position (`mr-1.5 h-4 w-4`) as before, so the layout is
  identical to reviewers. `Loader2` swap happens only while generating.

## Notes for downstream agents
- Do NOT add a real `/resume` route — the task explicitly forbids new
  routes; the new-window + `document.write` approach is intentional.
- If you want to change the resume accent color, edit `RESUME_CSS` constant
  in `src/components/site/resume-download.tsx` (currently `#0f766e` teal to
  match the portfolio's emerald/teal theme).
- The lazy wrappers can be reused: import `{ LazyShowcase, LazyPlayground }`
  from `@/components/site/lazy-section`.
