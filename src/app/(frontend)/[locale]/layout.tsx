import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Almarai, Inter, Playfair_Display } from 'next/font/google'
import { dict, isLocale } from '@/i18n'
import { getSiteSettings } from '@/lib/settings'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import '../globals.css'

const arabicFont = Almarai({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-ar',
  display: 'swap',
})

const latinFont = Inter({
  subsets: ['latin'],
  variable: '--font-en',
  display: 'swap',
})

const numberFont = Playfair_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-num',
  display: 'swap',
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = dict[locale]

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: { default: t.siteTitle, template: `%s | ${t.siteName}` },
    description: t.siteDescription,
    openGraph: {
      siteName: t.siteName,
      locale: locale === 'ar' ? 'ar_AR' : 'en_US',
      type: 'website',
      images: ['/images/og-image.jpg'],
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]
  const settings = await getSiteSettings(locale)

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${arabicFont.variable} ${latinFont.variable} ${numberFont.variable}`}
    >
      <body suppressHydrationWarning>
        <Header
          locale={locale}
          labels={{
            home: t.home,
            services: t.services,
            projects: t.projects,
            contact: t.contact,
            about: t.about,
            search: t.search,
            otherLang: t.otherLang,
          }}
        />
        {children}
        <Footer
          locale={locale}
          email={settings?.email || 'Architect@mhdassaf.net'}
          phone={settings?.phone || '+963 998 000 252'}
          labels={{
            contactTitle: t.contactTitle,
            linksTitle: t.linksTitle,
            address: settings?.address || t.address,
            emailLabel: t.emailLabel,
            mobileLabel: t.mobileLabel,
            about: t.about,
            contact: t.contact,
            projects: t.projects,
            copyright: settings?.copyright || t.copyright,
          }}
        />
      </body>
    </html>
  )
}
