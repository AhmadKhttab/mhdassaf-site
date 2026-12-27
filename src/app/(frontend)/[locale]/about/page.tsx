import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { dict, isLocale } from '@/i18n'
import { getAboutPage } from '@/lib/about'
import { aboutDefaults } from '@/lib/about-defaults'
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
    title: dict[locale].about,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: '/en/about', ar: '/ar/about' },
    },
  }
}

function imageUrl(media: unknown): string | undefined {
  if (media && typeof media === 'object') {
    const m = media as { url?: string | null; sizes?: { thumb?: { url?: string | null } } }
    return m.sizes?.thumb?.url || m.url || undefined
  }
  return undefined
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]
  const d = aboutDefaults[locale]
  const g = await getAboutPage(locale)

  const offices = g?.offices?.list && g.offices.list.length > 0 ? g.offices.list : d.offices.list

  const sections = [
    {
      key: 'about',
      title: g?.about?.title || d.about.title,
      paragraphs: [g?.about?.text1 || d.about.text1, g?.about?.text2 || d.about.text2],
      image: imageUrl(g?.about?.image) || '/images/about/about-1.webp',
    },
    {
      key: 'vision',
      title: g?.vision?.title || d.vision.title,
      paragraphs: [g?.vision?.text || d.vision.text],
      image: imageUrl(g?.vision?.image) || '/images/about/about-2.webp',
    },
    {
      key: 'mission',
      title: g?.mission?.title || d.mission.title,
      paragraphs: [g?.mission?.text || d.mission.text],
      image: imageUrl(g?.mission?.image) || '/images/about/about-3.webp',
    },
    {
      key: 'offices',
      title: g?.offices?.title || d.offices.title,
      paragraphs: [] as string[],
      image: imageUrl(g?.offices?.image) || '/images/about/about-4.webp',
    },
  ]

  return (
    <main className="services-page">
      {sections.map((s, i) => (
        <section key={s.key} className={`svc ${i % 2 === 0 ? 'svc--light' : 'svc--dark'}`}>
          <div className="svc__inner">
            <div className="svc__text">
              <h2 className={`svc__title${s.key === 'offices' ? ' svc__title--wrap' : ''}`}>
                <ArrowMark className="svc__mark" />
                {s.title}
              </h2>

              {s.paragraphs.map((p, n) => (
                <p key={n} className="svc__desc">
                  {p}
                </p>
              ))}

              {s.key === 'offices' && (
                <ul className="svc__offices">
                  {offices.map((o, n) => (
                    <li key={n}>
                      <strong>{o.city}</strong> {o.country}.
                    </li>
                  ))}
                </ul>
              )}

              <Link href={`/${locale}/contact`} className="btn-gold">
                {t.contact}
              </Link>
            </div>

            <div className="svc__media">
              <img src={s.image} alt={s.title} />
            </div>
          </div>
        </section>
      ))}
    </main>
  )
}
