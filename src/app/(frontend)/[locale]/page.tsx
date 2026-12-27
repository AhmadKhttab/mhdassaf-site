import Link from 'next/link'
import { notFound } from 'next/navigation'
import { dict, isLocale } from '@/i18n'
import { getHomePage, getClients, getCertificates, getFeaturedProjects } from '@/lib/home'
import { ArrowMark } from '@/components/ArrowMark'
import { CountUp } from '@/components/CountUp'
import { CertificatesGallery } from '@/components/CertificatesGallery'
import { certificates } from '@/lib/certificates'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', ar: '/ar', 'x-default': '/en' },
    },
  }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]

  const [home, clientDocs, certDocs, featuredDocs] = await Promise.all([
    getHomePage(locale),
    getClients(locale),
    getCertificates(locale),
    getFeaturedProjects(locale),
  ])

  const learnMore = home?.learnMore || t.learnMore

  const counters =
    home?.counters && home.counters.length > 0
      ? home.counters.map((c) => ({ value: c.value, suffix: c.suffix || '', label: c.label }))
      : [
          { value: 147, suffix: '', label: t.counterProjects },
          { value: 105, suffix: '', label: t.counterClients },
          { value: 25, suffix: '', label: t.counterTeam },
          { value: 21, suffix: '+', label: t.counterYears },
        ]

  const logoItems =
    clientDocs.length > 0
      ? clientDocs.flatMap((c) => {
          const logo = typeof c.logo === 'object' && c.logo ? c.logo : null
          return logo?.url ? [{ src: logo.url, name: c.name }] : []
        })
      : [1, 2, 3, 4, 5].map((n) => ({ src: `/images/client-${n}.webp`, name: '' }))

  const certItems =
    certDocs.length > 0
      ? certDocs.flatMap((c) => {
          const img = typeof c.image === 'object' && c.image ? c.image : null
          return img?.url
            ? [{ thumb: img.sizes?.thumb?.url || img.url, src: img.url, title: c.title }]
            : []
        })
      : certificates.map((c) => ({
          thumb: `/images/certs/cert-${c.id}-thumb.webp`,
          src: `/images/certs/cert-${c.id}.webp`,
          title: c.title[locale],
        }))

  const featuredItems = featuredDocs.flatMap((p) => {
    const cover = typeof p.coverImage === 'object' && p.coverImage ? p.coverImage : null
    return cover?.url
      ? [
          {
            src: cover.sizes?.thumb?.url || cover.url,
            href: `/${locale}/projects/${p.slug}`,
            alt: p.title,
          },
        ]
      : []
  })

  const defaultPortfolio = [1, 2, 3, 4].map((n) => ({
    src: `/images/portfolio-${n}.webp`,
    href: `/${locale}/projects`,
    alt: '',
  }))

  const portfolioItems = [...featuredItems, ...defaultPortfolio.slice(featuredItems.length)].slice(
    0,
    4,
  )

  return (
    <main className="home">
      <section className="about">
        <div className="about__inner">
          <div className="about__text">
            <h2 className="about__title">
              <ArrowMark className="about__mark" />
              {home?.about?.title || t.aboutTitle}
            </h2>
            <p>{home?.about?.text1 || t.aboutText1}</p>
            <p>{home?.about?.text2 || t.aboutText2}</p>
            <Link href={`/${locale}/about`} className="btn-gold">
              {learnMore}
            </Link>
          </div>

          <div className="about__media">
            <img src="/images/hero-slices.png" alt="" />
          </div>
        </div>
      </section>

      <section className="services">
        <div className="services__inner">
          <div className="services__media">
            <img src="/images/services-sketch.png" alt="" />
          </div>

          <div className="services__text">
            <p className="services__label">
              <ArrowMark className="services__mark" />
              {home?.services?.label || t.servicesLabel}
            </p>
            <h2 className="services__title">{home?.services?.title || t.servicesTitle}</h2>
            <p className="services__desc">{home?.services?.text || t.servicesText}</p>
            <Link href={`/${locale}/services`} className="btn-gold">
              {learnMore}
            </Link>
          </div>
        </div>
      </section>

      <section className="portfolio">
        <div className="portfolio__inner">
          <div className="portfolio__text">
            <h2 className="portfolio__title">
              <ArrowMark className="portfolio__mark" />
              {home?.portfolio?.title || t.portfolioTitle}
            </h2>
            <p className="portfolio__desc">{home?.portfolio?.text || t.portfolioText}</p>
            <Link href={`/${locale}/projects`} className="btn-gold">
              {learnMore}
            </Link>
            <Link href={portfolioItems[3].href} className="portfolio__thumb">
              <img src={portfolioItems[3].src} alt={portfolioItems[3].alt} />
            </Link>
          </div>

          <div className="portfolio__gallery">
            {portfolioItems.slice(0, 3).map((item, i) => (
              <Link key={`${item.src}-${i}`} href={item.href}>
                <img src={item.src} alt={item.alt} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="team">
        <div className="team__inner">
          <div className="team__text">
            <p className="team__label">
              <ArrowMark className="team__mark" />
              {home?.team?.label || t.teamLabel}
            </p>
            <h2 className="team__title">{home?.team?.title || t.teamTitle}</h2>
            <p className="team__desc">{home?.team?.text || t.teamText}</p>
            <Link href={`/${locale}/team`} className="btn-gold">
              {learnMore}
            </Link>
          </div>

          <div className="team__media">
            <img src="/images/team-photo.webp" alt={home?.team?.title || t.teamTitle} />
          </div>
        </div>
      </section>

      <section className="counter">
        <div className="counter__row">
          {counters.map((c, i) => (
            <div key={`${c.label}-${i}`} className="counter__item">
              <span className="counter__num">
                <CountUp to={c.value} suffix={c.suffix} />
              </span>
              <span className="counter__label">{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="clients">
        <div className="clients__inner">
          <h2 className="clients__title">
            <ArrowMark className="clients__mark" />
            {home?.clientsTitle || t.clientsTitle}
          </h2>

          <div className="clients__logos">
            {logoItems.map((logo, i) => (
              <img key={`${logo.src}-${i}`} src={logo.src} alt={logo.name} />
            ))}
          </div>

          <Link href={`/${locale}/about`} className="btn-gold">
            {learnMore}
          </Link>
        </div>
      </section>

      <section className="certs">
        <div className="certs__inner">
          <h2 className="certs__title">
            <ArrowMark className="certs__mark" />
            {home?.certificatesTitle || t.certsTitle}
          </h2>
          <CertificatesGallery
            items={certItems}
            labels={{ prev: t.prev, next: t.next, close: t.close }}
          />
        </div>
      </section>
    </main>
  )
}
