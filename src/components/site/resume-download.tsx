'use client'

/**
 * ResumeDownload — Client Component that generates a print-friendly,
 * single-page A4 HTML resume from the centralized portfolio data and
 * opens it in a new window with `window.print()` automatically triggered.
 *
 * Why a new window + document.write instead of a route? Because the
 * portfolio is a single-page app on `/` and we are not allowed to add new
 * routes. Opening a new window with our own HTML keeps the resume fully
 * printable (no nav, no animations, black on white, professional fonts)
 * while letting the user "Save as PDF" via the native print dialog.
 */

import * as React from 'react'
import { Download, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  profile,
  experiences,
  skillCategories,
  projects,
  certifications,
} from '@/lib/portfolio-data'

type ResumeDownloadProps = Pick<
  React.ComponentProps<typeof Button>,
  'variant' | 'size' | 'className'
>

/** Escape a string for safe injection into HTML text/attribute content. */
function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const RESUME_CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
@page { size: A4; margin: 14mm; }
html, body {
  background: #ffffff;
  color: #111111;
  font-family: 'Helvetica Neue', Arial, 'Segoe UI', sans-serif;
  font-size: 10.5pt;
  line-height: 1.45;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.page { max-width: 190mm; margin: 0 auto; padding: 4mm 0; }
header { border-bottom: 2px solid #0f766e; padding-bottom: 10px; margin-bottom: 14px; }
header h1 { font-size: 22pt; font-weight: 700; color: #0f766e; letter-spacing: -0.01em; }
header .role { font-size: 12pt; color: #374151; font-weight: 600; margin-top: 2px; }
header .contact { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 8px; font-size: 10pt; color: #374151; }
header .contact li::before { content: "•"; color: #0f766e; margin-right: 6px; }
header .availability { margin-top: 8px; font-size: 10pt; color: #0f766e; font-style: italic; }
section { margin-bottom: 14px; }
section h2 {
  font-size: 11.5pt;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #0f766e;
  border-bottom: 1px solid #d1d5db;
  padding-bottom: 3px;
  margin-bottom: 8px;
}
p { margin-bottom: 4px; }
ul { margin-left: 18px; margin-top: 2px; }
li { margin-bottom: 2px; }
.skill-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 22px; }
.skill-cat h3 { font-size: 10.5pt; font-weight: 700; color: #111827; margin-bottom: 3px; }
.skill-cat ul { list-style: none; margin-left: 0; }
.skill-cat li {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 10pt;
  padding: 2px 0;
  border-bottom: 1px dotted #e5e7eb;
}
.skill-cat li .level { color: #0f766e; font-weight: 600; font-variant-numeric: tabular-nums; }
.exp { margin-bottom: 9px; }
.exp-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.exp-head .period { font-size: 9.5pt; color: #6b7280; font-variant-numeric: tabular-nums; white-space: nowrap; }
.exp .location { font-size: 9.5pt; color: #6b7280; font-style: italic; margin-top: 1px; }
.exp ul { margin-top: 3px; }
.proj { margin-bottom: 9px; }
.proj-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.proj-head .cat {
  font-size: 8.5pt;
  background: #0f766e;
  color: #ffffff;
  padding: 1px 8px;
  border-radius: 3px;
  font-weight: 600;
}
.proj-head .period { font-size: 9.5pt; color: #6b7280; font-variant-numeric: tabular-nums; }
.metrics { list-style: none; margin-left: 0; display: flex; flex-wrap: wrap; gap: 4px 18px; margin-top: 3px; }
.metrics li { font-size: 9.5pt; color: #374151; }
.metrics li strong { color: #0f766e; font-variant-numeric: tabular-nums; }
.cert-list { list-style: none; margin-left: 0; }
.cert-list li { padding: 2px 0; border-bottom: 1px dotted #e5e7eb; font-size: 10pt; }
.cert-list li strong { color: #111827; }
.foot { margin-top: 12px; padding-top: 6px; border-top: 1px solid #e5e7eb; font-size: 9pt; color: #9ca3af; text-align: center; }
@media print {
  body { font-size: 10pt; }
  .no-print { display: none !important; }
}
`

function buildResumeHtml(): string {
  const skillCatsHtml = skillCategories
    .map((cat) => {
      const skillsHtml = cat.skills
        .map(
          (s) =>
            `<li><span>${esc(s.name)}</span><span class="level">${String(s.level)}%</span></li>`
        )
        .join('')
      return `<div class="skill-cat"><h3>${esc(cat.title)}</h3><ul>${skillsHtml}</ul></div>`
    })
    .join('')

  const expHtml = experiences
    .map((exp) => {
      const achHtml = exp.achievements.map((a) => `<li>${esc(a)}</li>`).join('')
      return `
        <div class="exp">
          <div class="exp-head">
            <span><strong>${esc(exp.role)}</strong> — ${esc(exp.company)}</span>
            <span class="period">${esc(exp.period)}</span>
          </div>
          <p class="location">${esc(exp.location)}</p>
          <p>${esc(exp.description)}</p>
          <ul>${achHtml}</ul>
        </div>`
    })
    .join('')

  const projHtml = projects
    .slice(0, 6)
    .map((p) => {
      const metricsHtml = p.metrics
        .map((m) => `<li><strong>${esc(m.value)}</strong> ${esc(m.label)}</li>`)
        .join('')
      return `
        <div class="proj">
          <div class="proj-head">
            <span><strong>${esc(p.title)}</strong></span>
            <span class="cat">${esc(p.category)}</span>
            <span class="period">${esc(p.period)}</span>
          </div>
          <p>${esc(p.summary)}</p>
          <ul class="metrics">${metricsHtml}</ul>
        </div>`
    })
    .join('')

  const certHtml = certifications
    .map(
      (c) =>
        `<li><strong>${esc(c.name)}</strong> — ${esc(c.issuer)} (${esc(c.year)})</li>`
    )
    .join('')

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>CV — ${esc(profile.name)}</title>
<style>${RESUME_CSS}</style>
</head>
<body>
<div class="page">
  <header>
    <h1>${esc(profile.name)}</h1>
    <p class="role">${esc(profile.role)}</p>
    <ul class="contact">
      <li>${esc(profile.email)}</li>
      <li>${esc(profile.phone)}</li>
      <li>${esc(profile.location)}</li>
    </ul>
    <p class="availability">${esc(profile.availability)}</p>
  </header>

  <section>
    <h2>Tóm tắt</h2>
    <p>${esc(profile.bioShort)}</p>
  </section>

  <section>
    <h2>Kỹ năng</h2>
    <div class="skill-grid">${skillCatsHtml}</div>
  </section>

  <section>
    <h2>Kinh nghiệm làm việc</h2>
    ${expHtml}
  </section>

  <section>
    <h2>Dự án tiêu biểu</h2>
    ${projHtml}
  </section>

  <section>
    <h2>Học vấn &amp; Chứng chỉ</h2>
    <ul class="cert-list">${certHtml}</ul>
  </section>

  <p class="foot">CV được tạo từ portfolio — ${esc(profile.name)} · ${esc(profile.email)}</p>
</div>
<script>
  (function () {
    function go() {
      try { window.focus(); window.print(); } catch (e) { /* noop */ }
    }
    if (document.readyState === 'complete') {
      setTimeout(go, 250);
    } else {
      window.addEventListener('load', function () { setTimeout(go, 250); });
    }
  })();
</script>
</body>
</html>`
}

export function ResumeDownload({ variant, size, className }: ResumeDownloadProps) {
  const [loading, setLoading] = React.useState(false)

  const handleClick = React.useCallback(() => {
    setLoading(true)
    try {
      const win = window.open('', '_blank', 'noopener,noreferrer,width=1024,height=768')
      if (!win) {
        toast.error(
          'Trình duyệt đã chặn cửa sổ pop-up. Vui lòng cho phép pop-up để tải CV.'
        )
        return
      }
      const html = buildResumeHtml()
      win.document.open()
      win.document.write(html)
      win.document.close()
      toast.success('Đã mở bản CV in. Chọn "Lưu thành PDF" để tải về.')
    } catch (err) {
      console.error('[ResumeDownload] error generating resume', err)
      toast.error('Không thể tạo CV. Vui lòng thử lại.')
    } finally {
      // Brief debounce so the spinner is visible even on fast machines
      setTimeout(() => setLoading(false), 600)
    }
  }, [])

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={handleClick}
      disabled={loading}
      aria-label="Tải CV PDF"
      data-resume-download=""
    >
      {loading ? (
        <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
      ) : (
        <Download className="mr-1.5 h-4 w-4" />
      )}
      Tải CV
    </Button>
  )
}
