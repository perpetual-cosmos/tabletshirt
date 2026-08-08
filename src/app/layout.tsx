import type { Metadata } from 'next'
import './globals.css'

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
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  )
}


