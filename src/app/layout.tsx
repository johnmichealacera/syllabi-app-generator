import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'e-Library Syllabi Management System for BGFC',
  description:
    'e-Library syllabi management system for Bucas Grande Foundation College',
  keywords: ['syllabus', 'BGFC', 'e-library', 'education', 'curriculum'],
  authors: [{ name: 'BGFC Development Team' }],
  applicationName: 'BGFC e-Library Syllabi',
  manifest: '/site.webmanifest',
  themeColor: '#0F5C4C',
  icons: {
    icon: [
      { url: '/brand/elibrary-mark.svg', type: 'image/svg+xml' },
      { url: '/brand/elibrary-mark-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'e-Library Syllabi Management System for BGFC',
    description:
      'Create and export BGFC course syllabi in the F-ASA-013 college format.',
    images: [{ url: '/brand/elibrary-mark-512.png', width: 512, height: 512 }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Toaster>
          <main className="min-h-screen bg-background">
            {children}
          </main>
        </Toaster>
      </body>
    </html>
  )
}
