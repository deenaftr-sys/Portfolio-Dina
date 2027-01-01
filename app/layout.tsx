import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { AppProvider } from '@/components/app-provider'
import { Header } from '@/components/header'
import './globals.css'
import Script from "next/script";
// Variable font: covers the 300/400 weights Framer uses plus bold runs.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const title = 'Dina Fitriani — Multidisciplinary Creative Professional'
const description =
  'Portfolio of Dina Fitriani, a multidisciplinary creative professional in Indonesia working across marketing, brand development, and visual communication.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#151515',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-ink`}>
      <body className="font-sans antialiased">
        <AppProvider>
          <Header />
          {children}
        </AppProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
                <Script src="https://www.googletagmanager.com/gtag/js?id=G-TQXGFKGS3B" strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-TQXGFKGS3B');`}
        </Script>
      </body>
    </html>
  )
}

