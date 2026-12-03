import type { Metadata, Viewport } from 'next'
import './globals.css'
import MiniPlayer from '@/components/MiniPlayer'

const appName = 'Synchra'
const fullTitle = 'Synchra — Tune Probability with Precision Audio | CK42X'
const description = 'A production-ready binaural beats web application with build-time audio ingestion, Web Audio API processing, LUFS normalization, and offline PWA support.'

export const metadata: Metadata = {
  title: {
    default: fullTitle,
    template: `%s | ${appName}`,
  },
  description,
  keywords: ['binaural beats', 'meditation', 'focus', 'sleep', 'audio', 'pwa'],
  authors: [{ name: 'CK42X', url: 'https://www.ck42x.com' }],
  creator: 'CK42X',
  publisher: 'CK42X',
  metadataBase: new URL('https://synchra-peach.vercel.app'),
  alternates: {
    canonical: 'https://synchra-peach.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://synchra-peach.vercel.app',
    siteName: appName,
    title: fullTitle,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: fullTitle,
    description,
    creator: '@ck42x',
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: appName,
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon-192.png',
    apple: '/icon-192.png',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0b0d10',
  colorScheme: 'dark',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Synchra',
  url: 'https://synchra-peach.vercel.app',
  description,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'All',
  browser: 'Requires HTML5 Web Audio API and ServiceWorker support',
  publisher: {
    '@type': 'Organization',
    name: 'CK42X',
    url: 'https://www.ck42x.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
        </div>
        <MiniPlayer />
        <script dangerouslySetInnerHTML={{__html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
              navigator.serviceWorker.register('/sw.js').catch(() => {});
            });
          }
        `}} />
      </body>
    </html>
  )
}
