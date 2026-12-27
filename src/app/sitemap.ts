import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const staticPaths = ['', '/projects', '/services', '/about', '/team']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}/en${p}`,
    alternates: { languages: { en: `${base}/en${p}`, ar: `${base}/ar${p}` } },
  }))

  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      depth: 0,
      limit: 1000,
      select: { slug: true, updatedAt: true },
    })
    for (const p of docs) {
      entries.push({
        url: `${base}/en/projects/${p.slug}`,
        lastModified: p.updatedAt,
        alternates: {
          languages: {
            en: `${base}/en/projects/${p.slug}`,
            ar: `${base}/ar/projects/${p.slug}`,
          },
        },
      })
    }
  } catch (error) {
    console.error('Sitemap: could not load projects.', error)
  }

  return entries
}
