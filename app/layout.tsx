import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Inter, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { COMPANY, IMG } from '@/lib/site'
import { PREVIEW_COOKIE } from '@/lib/site-content/site-content'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const lora = Lora({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-lora', display: 'swap' })

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nutraliveingredients.com').replace(/\/$/, '')

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'NutraLive | Herbal Extracts & Nutritional Ingredients',
    template: '%s | NutraLive',
  },
  description:
    'NutraLive supplies herbal extracts, amino acids, functional & organic ingredients plus OEM granulation, tablets & capsules for global brands.',
  keywords: [
    'herbal extracts supplier',
    'nutritional and cosmetic ingredients',
    'amino acids manufacturer',
    'functional ingredients',
    'organic ingredients USDA NOP',
    'nutraceutical raw materials',
    'OEM granulation tableting capsules',
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'NutraLive | Nutritional & Cosmetic Ingredients',
    description:
      'Herbal extracts, amino acids, functional & organic ingredients with OEM granulation, premix, tableting & hard capsule manufacturing.',
    type: 'website',
    url: SITE_URL,
    siteName: 'NutraLive',
    images: [{ url: IMG.banner1, width: 1408, height: 768, alt: 'NutraLive nutritional and cosmetic ingredients' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NutraLive | Nutritional & Cosmetic Ingredients',
    description:
      'Herbal extracts, amino acids, functional & organic ingredients with OEM granulation, premix, tableting & capsules.',
    images: [IMG.banner1],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY.legalName,
      alternateName: COMPANY.brand,
      url: SITE_URL,
      logo: IMG.logo,
      foundingDate: String(COMPANY.founded),
      email: COMPANY.email,
      telephone: COMPANY.phones[0].label,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Unit 2 (Fudi Center), No. 89 Kazimen, Qinhuai District',
        addressLocality: 'Nanjing',
        addressRegion: 'Jiangsu',
        addressCountry: 'CN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${COMPANY.brand} — ${COMPANY.tagline}`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ],
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies()
  const isPreview = cookieStore.has(PREVIEW_COOKIE)

  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        {isPreview && (
          <div className="flex items-center justify-between gap-4 bg-forest px-4 py-2 text-xs text-white">
            <span>Site Content Preview Mode — draft changes are visible only in this session.</span>
            <form action="/api/site-content/exit-preview" method="post">
              <button
                type="submit"
                className="rounded border border-white/40 px-2.5 py-1 font-semibold hover:bg-white/15"
              >
                Exit Preview
              </button>
            </form>
          </div>
        )}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {!isPreview && process.env.NODE_ENV === 'production' && <Analytics />}
        <script
          async
          src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(process.env.NEXT_PUBLIC_TENANT_ID || "9a34602d-2259-4314-99bd-428d72634344")}`}
        />
      </body>
    </html>
  )
}
