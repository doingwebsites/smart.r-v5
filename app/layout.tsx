import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: 'Smart.R | AI-Powered Recruiting Platform',
  description: 'Hire smarter in minutes. The AI-powered recruiting platform that takes you from sourcing to signing. Clean, fast, built for modern teams.',
  keywords: ['ATS', 'applicant tracking system', 'recruiting', 'hiring', 'AI recruiting', 'HR software'],
  openGraph: {
    title: 'Smart.R | AI-Powered Recruiting Platform',
    description: 'Hire smarter in minutes. The AI-powered recruiting platform that takes you from sourcing to signing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart.R | AI-Powered Recruiting Platform',
    description: 'Hire smarter in minutes. The AI-powered recruiting platform that takes you from sourcing to signing.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
