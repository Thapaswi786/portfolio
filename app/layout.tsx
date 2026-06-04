import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Thapaswi SJ | Full Stack Developer',
  description:
    'Portfolio of Thapaswi SJ - Full Stack Developer specializing in React, Node.js, and the MERN stack. Building scalable applications and exceptional digital experiences.',
  keywords: [
    'Thapaswi SJ',
    'Full Stack Developer',
    'React Developer',
    'MERN Stack',
    'Web Developer',
    'Software Engineer',
    'Portfolio',
  ],
  authors: [{ name: 'Thapaswi SJ' }],
  creator: 'Thapaswi SJ',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://thapaswi.dev',
    title: 'Thapaswi SJ | Full Stack Developer',
    description:
      'Portfolio of Thapaswi SJ - Full Stack Developer specializing in React, Node.js, and the MERN stack.',
    siteName: 'Thapaswi SJ Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thapaswi SJ | Full Stack Developer',
    description:
      'Portfolio of Thapaswi SJ - Full Stack Developer specializing in React, Node.js, and the MERN stack.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#030712',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
