import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif, Montserrat, Archivo, Bodoni_Moda } from 'next/font/google'
import Script from 'next/script'
import { baseMetadata } from './metadata'
import { organizationSchema, mobileAppSchema, websiteSchema } from './structured-data'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import NewsletterSignup from '@/components/NewsletterSignup'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
})

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: '400',
  style: ['italic'],
  variable: '--font-bodoni-moda',
  display: 'swap',
})


export const metadata: Metadata = {
  ...baseMetadata,
  alternates: {
    types: {
      'application/rss+xml': 'https://parentaladminmanager.com/feed.xml',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${instrumentSerif.variable} ${montserrat.variable} ${archivo.variable} ${bodoniModa.variable}`}>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1BMMSSHD1W"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            // Family invite links carry a secret token in the URL. Never start
            // GA on /invite, so the token can't reach page_location, link_url
            // or the next page's referrer.
            var path = window.location.pathname;
            if (path.indexOf('/invite') !== 0) {
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){dataLayer.push(arguments);};
              gtag('js', new Date());
              gtag('config', 'G-1BMMSSHD1W');
            }
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileAppSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Nav />
        {children}
        <NewsletterSignup />
        <Footer />
      </body>
    </html>
  )
}
