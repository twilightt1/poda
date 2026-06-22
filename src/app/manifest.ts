import type { MetadataRoute } from 'next'
import { profile } from '@/lib/portfolio-data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.role}`,
    short_name: profile.name,
    description: profile.bioShort,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a1f1a',
    theme_color: '#0f766e',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
