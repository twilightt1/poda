# Task 6-b — full-stack-developer (Command Palette enhancements)

## What I was asked to do
Enhance the Command Palette with 4 features:
1. Fuzzy search (custom subsequence matcher with bonuses)
2. New "Dự án" group with all 6 projects
3. New "Kỹ năng" group with all skills
4. Recent items via localStorage (key `portfolio:recent-cmd-items`)
Plus: add a 5th "Tải CV" action that clicks the `[data-resume-download]` button, and wire up the `open-project-modal` event listener in ProjectsSection.

## Files I touched
- `src/components/site/command-palette.tsx` — REWRITE. Added:
  - `fuzzyMatch(value, search): number` — subsequence matcher with 3 bonuses (contiguous +0.3, word-boundary +0.15×ratio, early-position +0.05×(1−i/len)). Wired into `<Command filter={fuzzyFilter}>`.
  - State `search` (via `onValueChange` on `<Command>`) and `recentIds: string[]` (loaded from localStorage on mount).
  - `projectActions` (6 items from `projects`), `skillActions` (16 items flat from `skillCategories`), added "Tải CV" to `actionItems` (id `download-resume`, clicks `[data-resume-download]`).
  - `recordRecent(id)` prepend+dedupe+slice 5+save, `handleSelect(item)` = recordRecent + run + close.
  - `allItemsById` Map for O(1) recent-item lookup.
  - `showRecent` logic: recentIds non-empty AND (search empty OR ≥1 recent fuzzy-matches `${label} ${hint}`).
  - New groups: "Gần đây" (conditional), "Dự án", "Kỹ năng" — existing "Điều hướng" + "Hành động" preserved.
  - `PaletteItem` extended: optional `value` (recent items use `recent:${id}:${label}` to avoid cmdk value collisions) + `onSelect?: (item) => void` prop.
- `src/components/sections/projects-section.tsx` — added `useEffect` registering a `open-project-modal` CustomEvent listener that finds the project by id and calls `setSelected(p)` to open the modal. Cleanup on unmount.
- `src/components/site/resume-download.tsx` — added `data-resume-download=""` attribute to the `<Button>` so command palette can find+click it via `document.querySelector('[data-resume-download]')`.

## Event / selector contracts
- `window.dispatchEvent(new CustomEvent<string>('open-project-modal', { detail: projectId }))` — emitted by command palette, listened by ProjectsSection.
- `[data-resume-download]` selector on the ResumeDownload button — clicked by command palette's "Tải CV" action.

## Recent-item ID scheme
- `nav-#home`, `nav-#about`, ... (one per nav item)
- `copy-email`, `mailto`, `toggle-theme`, `scroll-top`, `download-resume`
- `project-p1` ... `project-p6`
- `skill-${catIdx}-${skillIdx}` (positional, stable across reloads)

## Quality gates
- `bun run lint` → 0 errors / 0 warnings.
- `bunx tsc --noEmit` scoped to `src/` → 0 errors.
- `tail dev.log` → latest `GET / 200` confirms clean compile.
- No `any` types. Existing 2 groups preserved. No new routes. Only existing lucide-react icons used (4 new imports: Download, TrendingUp, Database, Lightbulb).

## Notes for downstream agents
- The `close()` call has been moved out of individual `run()` callbacks into the `handleSelect` wrapper — every palette item now closes the dialog after running. If you add new items, just provide a `run()` that does the business logic; you don't need to call `close()` inside it.
- Recent items are stored by ID (not label) so label changes don't break history. IDs are positional/stable.
- The fuzzy matcher returns 0 for no-match and 0.5-1 for matches; cmdk uses this to rank items in the list.
- Recent items use a unique `value` prop (`recent:${id}:${label}`) to avoid collisions in cmdk's internal value index — the fuzzy matcher still finds them because it's subsequence-based.
