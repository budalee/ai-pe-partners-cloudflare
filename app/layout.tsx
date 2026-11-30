import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Newsreader, Inter } from 'next/font/google'
import { MotionConfig } from 'motion/react'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://aipepartners.com'),
  alternates: { canonical: '/' },
  title: 'AI PE Partners — Institutional CRE Evergreen Fund',
  description:
    'Data-driven acquisition, permanent hold strategy, and insurance-grade capital preservation for institutional investors.',
  generator: 'v0.app',
  openGraph: {
    title: 'AI PE Partners — Institutional CRE Evergreen Fund',
    description:
      'Data-driven acquisition, permanent hold strategy, and insurance-grade capital preservation for institutional investors.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#12182b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
