import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dict, isLocale } from '@/i18n'
import { getTeamMembers } from '@/lib/team'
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
    title: dict[locale].teamTitle,
    alternates: {
      canonical: `/${locale}/team`,
      languages: { en: '/en/team', ar: '/ar/team' },
    },
  }
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]
  const members = await getTeamMembers(locale)

  return (
    <main className="team-page">
      <div className="team-page__inner">
        <h1 className="team-page__title">
          <ArrowMark className="team-page__mark" />
          {t.teamTitle}
        </h1>

        <div className="team-grid">
          {members.map((m) => {
            const photo = typeof m.photo === 'object' && m.photo ? m.photo : null
            const src = photo?.sizes?.thumb?.url || photo?.url || '/images/team/avatar.svg'
            return (
              <article key={m.id} className="member">
                <div className="member__photo">
                  <img src={src} alt={m.name} />
                </div>
                <h3 className="member__name">{m.name}</h3>
                {m.role && <p className="member__role">{m.role}</p>}
              </article>
            )
          })}
        </div>
      </div>
    </main>
  )
}
