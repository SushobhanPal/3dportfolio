import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sushobhan Pal - AI & ML Engineer',
  description: 'Futuristic 3D Portfolio showcasing AI & ML projects, hackathon achievements, and technical expertise',
  keywords: ['portfolio', '3D', 'AI', 'ML', 'React', 'Three.js', 'Next.js'],
  authors: [{ name: 'Sushobhan Pal' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sushobhan-pal.vercel.app',
    title: 'Sushobhan Pal - AI & ML Engineer',
    description: 'Futuristic 3D Portfolio showcasing AI & ML projects, hackathon achievements, and technical expertise',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sushobhan Pal Portfolio',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}