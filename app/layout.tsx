import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

import './portfolio.css'
import Navbar from './components/layout/navbar'
import Footer from './components/layout/footer'

export const metadata = {
  metadataBase: new URL('https://jakelipson.com'),
  title: 'Jake Lipson',
  description: 'Software engineer based in New York City.',
  openGraph: {
    title: 'Jake Lipson',
    description: 'Software engineer based in New York City.',
    images: [
      {
        url: '/images/opengraph/portfolio-card.png',
        width: 1200,
        height: 630,
        alt: 'Jake Lipson, software engineer based in New York City',
      }
    ],
    locale: 'en-us',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jake Lipson',
    description: 'Software engineer based in New York City.',
    images: ['/images/opengraph/portfolio-card.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
