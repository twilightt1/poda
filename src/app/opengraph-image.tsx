import { ImageResponse } from 'next/og'
import { profile, stats } from '@/lib/portfolio-data'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${profile.name} — ${profile.role} | Portfolio Data Analyst`

export default async function OpengraphImage() {
  const statPills = stats.slice(0, 4)
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          backgroundColor: '#0a1410',
          backgroundImage:
            'linear-gradient(135deg, #0a1410 0%, #0d1a14 50%, #0a1410 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(72, 187, 120, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(72, 187, 120, 0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-50px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.18), transparent 60%)',
          }}
        />

        {/* Top: badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: '#10b981',
            }}
          >
            <span style={{ color: '#0a1410', fontSize: '22px', fontWeight: 800 }}>📊</span>
          </div>
          <span
            style={{
              color: '#10b981',
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Data Analyst Portfolio
          </span>
        </div>

        {/* Middle: name + role */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '760px' }}>
            <span
              style={{
                color: '#ffffff',
                fontSize: '76px',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              {profile.name}
            </span>
            <span
              style={{
                color: '#10b981',
                fontSize: '30px',
                fontWeight: 600,
                marginTop: '8px',
              }}
            >
              {profile.role}
            </span>
            <span
              style={{
                color: '#9ca3af',
                fontSize: '22px',
                fontWeight: 400,
                marginTop: '12px',
                maxWidth: '680px',
              }}
            >
              {profile.tagline}
            </span>
          </div>

          {/* Decorative line chart */}
          <div style={{ position: 'absolute', right: '0', top: '0', display: 'flex' }}>
            <svg width="280" height="160" viewBox="0 0 280 160" fill="none">
              <defs>
                <linearGradient id="og-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M10 130 L40 110 L70 118 L100 85 L130 92 L160 60 L190 48 L220 30 L250 22 L270 12"
                stroke="#10b981"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 130 L40 110 L70 118 L100 85 L130 92 L160 60 L190 48 L220 30 L250 22 L270 12 L270 160 L10 160 Z"
                fill="url(#og-grad)"
              />
              <circle cx="270" cy="12" r="5" fill="#10b981" />
            </svg>
          </div>
        </div>

        {/* Bottom: stat pills */}
        <div style={{ display: 'flex', gap: '16px', position: 'relative' }}>
          {statPills.map((s) => (
            <div
              key={s.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '14px 22px',
                borderRadius: '14px',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <span
                style={{
                  color: '#10b981',
                  fontSize: '28px',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {s.value}
                {s.suffix}
              </span>
              <span
                style={{
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: 500,
                  marginTop: '6px',
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
