import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { dict, isLocale } from '@/i18n'
import { getServices } from '@/lib/services'
import { ArrowMark } from '@/components/ArrowMark'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return {
    title: dict[locale].services,
    alternates: {
      canonical: `/${locale}/services`,
      languages: { en: '/en/services', ar: '/ar/services' },
    },
  }
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]
  const services = await getServices(locale)

  return (
    <main className="services-page">
      {services.map((s, i) => {
        const img = typeof s.image === 'object' && s.image ? s.image : null
        const src = img?.sizes?.thumb?.url || img?.url
        return (
          <section key={s.id} className={`svc ${i % 2 === 0 ? 'svc--light' : 'svc--dark'}`}>
            <div className="svc__inner">
              <div className="svc__text">
                <h2 className="svc__title">
                  <ArrowMark className="svc__mark" />
                  {s.title}
                </h2>
                {s.summary && <p className="svc__summary">{s.summary}</p>}
                {s.description && <p className="svc__desc">{s.description}</p>}
                <Link href={`/${locale}/contact`} className="btn-gold">
                  {t.contact}
                </Link>
              </div>

              <div className="svc__media">{src && <img src={src} alt={s.title} />}</div>
            </div>
          </section>
        )
      })}
    </main>
  )
}
