import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { dict, isLocale } from '@/i18n'

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'projects',
    locale,
    depth: 1,
    sort: '-date',
    limit: 100,
  })

  return (
    <main>
      <h1>{t.projects}</h1>
      {docs.length === 0 && <p>{t.noProjects}</p>}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        {docs.map((p) => {
          const cover = typeof p.coverImage === 'object' ? p.coverImage : null
          return (
            <Link key={p.id} href={`/${locale}/projects/${p.slug}`}>
              {cover?.url && (
                <img src={cover.url} alt={cover.alt ?? p.title} style={{ width: '100%' }} />
              )}
              <h3>{p.title}</h3>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
