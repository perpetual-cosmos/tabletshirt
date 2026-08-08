import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tablettshirt.com'),
  title: 'TABLETTSHIRT™ — The Pocket-Sized Wardrobe | Revolutionary Compressed T-Shirt',
  description: 'Experience TABLETTSHIRT™: Ultra-compact, shrink-wrapped 100% organic cotton t-shirt that expands in seconds with water. Engineered for minimalist travel and brutalist elegance.',
  keywords: ['tablettshirt', 'tablet t-shirt', 'compressed t-shirt', 'tablettshirt', 'travel wardrobe', 'pocket t-shirt', 'hydro-expansion', 'minimalist apparel'],
  openGraph: {
    title: 'TABLETTSHIRT™ — The Pocket-Sized Wardrobe',
    description: 'Ultra-compact compressed t-shirt expanding in seconds with water.',
    images: ['/desktopproductvid/frame_240.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${syne.variable}`}>
      <body className="antialiased selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  )
}

