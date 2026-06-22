# Task 2-d — full-stack-developer (Interactive Metrics Playground)

## What I was asked to do
Build a NEW interactive "Metrics Playground" section — a live mini-dashboard where users toggle dataset / time range / chart type / comparison and watch charts + KPI cards update in real-time. Files owned: `src/components/sections/playground-section.tsx` (new), `src/lib/portfolio-data.ts` (append-only), `src/app/page.tsx` (wire between Showcase & Projects).

## Files I touched
- `src/lib/portfolio-data.ts` — APPENDED: types `PlaygroundPoint`, `PlaygroundDataset`, `PlaygroundRange`; helpers `lcg()` (deterministic LCG), `roundPlayground()`, `generateSeries(seed, points, base, volatility, labelTemplate)`, `formatPlaygroundValue(value, unit)`; data `playgroundDatasets` (3: Doanh thu/Người dùng/Tỷ lệ chuyển đổi), `playgroundRanges` (3: 7 ngày/30 ngày/90 ngày). No existing export removed/renamed.
- `src/components/sections/playground-section.tsx` — NEW client component.
- `src/app/page.tsx` — added import + `<PlaygroundSection />` between `<ShowcaseSection />` and `<ProjectsSection />`.

## Interactive controls
1. Dataset toggle (3): Doanh thu / Người dùng / Tỷ lệ chuyển đổi — button group, aria-pressed.
2. Time range toggle (3): 7 ngày (7 weekday points) / 30 ngày (15 bi-daily points) / 90 ngày (13 weekly points).
3. Chart type toggle (3): Area / Bar / Line — same data, different viz.
4. Comparison switch: "Kỳ trước" — overlays dashed prev-period Line (var(--chart-4)) on the chart.
5. Reset button — restores all defaults.

## KPI cards (3)
- Tổng (sum) — Coins icon, chart-1 accent.
- Trung bình (mean) — Activity icon, chart-2 accent.
- Tăng trưởng ((last-first)/first*100) — TrendingUp/TrendingDown icon, chart-1 (up) / chart-4 (down) accent. Format `+12.3%`.
All numbers use a custom `AnimatedNumber` (rAF easeOutCubic count-up) with `tabular-nums`.

## Hydration strategy (NO mismatch)
- `series` computed via `useMemo` with deterministic LCG seed (no `Math.random` / `Date.now`) → identical on SSR & client.
- Chart (`ResponsiveContainer` + recharts) gated behind `mounted` flag (`useState(false)` → `useEffect(() => setMounted(true))`). SSR renders `<Skeleton>`, client-first renders `<Skeleton>` (match), then after mount recharts renders. No mismatch.
- KPI numbers gated behind same `mounted` flag: show `<Skeleton>` until mounted, then `<AnimatedNumber>` (starts at 0, animates up). Initial SSR/first-paint is Skeleton on both sides → match.
- `framer-motion` `whileInView` initial state (`opacity:0, y:24`) is applied identically on SSR and client-first.

## Design system compliance
- Emerald/teal OKLCH via CSS vars: `var(--primary)`, `var(--chart-1..5)`, `var(--card)`, `var(--border)`, `var(--muted-foreground)`, `var(--accent)`, `var(--popover)`, `var(--background)`. NO indigo/blue, NO raw green/red (used chart-1/chart-4 for growth direction).
- Section wrapper `<section id="playground" className="relative scroll-mt-20 py-20 sm:py-24">` + `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`. `bg-grid opacity-30` background layer + radial glow div (`bg-chart-1/10 blur-3xl`).
- `SectionHeader` with eyebrow "Metrics Playground", title with `<span className="text-gradient">tương tác</span>`.
- shadcn/ui: `Card`, `CardContent`, `Button`, `Badge`, `Switch`, `Skeleton`.
- recharts: `ResponsiveContainer`, `AreaChart`/`Area`, `BarChart`/`Bar`/`Cell`, `LineChart`/`Line`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`. Tooltip style per spec. Series colors from `var(--chart-1..4)`.
- framer-motion reveal: `initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:0.5}}`.
- lucide-react icons.
- Content in Vietnamese.
- Existing utilities used: `bg-grid`, `text-gradient`, `card-hover-lift`. No edits to globals.css.

## Accessibility
- Toggle pills: native `<button>` with `aria-pressed` + `aria-label`, wrapped in `role="group"` with `aria-label`.
- Switch: `aria-label="So sánh với kỳ trước"`.
- Chart container: `role="img"` with descriptive `aria-label` (chart type + dataset + range + point count).
- KPI cards convey data in text (label + formatted number).
- Keyboard accessible (native buttons, focus-visible ring on pills).

## Responsive
- Controls: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4` — stacks on mobile, 2-col on sm, 4-col row on lg.
- KPI cards: `grid gap-4 sm:grid-cols-3`.
- Chart: `h-72 sm:h-80`, full width.
- Toggle groups `flex-wrap` so labels don't overflow on narrow screens.

## Live indicator + hint
- "Dữ liệu mẫu tương tác" badge with `animate-ping` green dot (chart-1) near section top.
- Hint text under chart: "Thử đổi dataset, khoảng thời gian và kiểu biểu đồ..." with Sparkles icon.

## Verification
- `bun run lint` → PASS (0 errors, only `$ eslint .` output).
- `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` → **200**.
- SSR HTML contains: `id="playground"`, "Metrics Playground", "Khám phá dữ liệu", "Dữ liệu mẫu tương tác".
- dev.log clean — no errors, no hydration warnings, only successful GET / 200 + manifest 200.
