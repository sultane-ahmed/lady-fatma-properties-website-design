import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: {
    default: 'Lady Fatma Properties | Construction, Boreholes & Humanitarian Services',
    template: '%s | Lady Fatma Properties',
  },
  description:
    'Lady Fatma Properties delivers quality construction, borehole drilling and water infrastructure, mosque and madrasa projects, and humanitarian programmes from Malindi, Kenya.',
  keywords: [
    'borehole drilling Kenya',
    'water well construction Malindi',
    'construction company Malindi',
    'mosque construction Kenya',
    'Qurbani Kenya',
    'food distribution Kenya',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Lady Fatma Properties',
    description: 'Serving Humanity. Building Hope. Creating Lasting Impact.',
    images: ['/images/well-337-drilling.jpg'],
    locale: 'en_KE',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#10243a',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
