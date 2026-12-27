import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/i18n'

export async function getHomePage(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug: 'home-page', locale })
  } catch (error) {
    console.error('Could not load home page content, using defaults.', error)
    return null
  }
}

export async function getClients(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'clients',
      locale,
      depth: 1,
      sort: 'order',
      limit: 50,
    })
    return docs
  } catch (error) {
    console.error('Could not load clients, using defaults.', error)
    return []
  }
}

export async function getCertificates(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'certificates',
      locale,
      depth: 1,
      sort: 'order',
      limit: 100,
    })
    return docs
  } catch (error) {
    console.error('Could not load certificates, using defaults.', error)
    return []
  }
}

export async function getFeaturedProjects(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      locale,
      depth: 1,
      sort: '-date',
      limit: 4,
      where: { featured: { equals: true } },
    })
    return docs
  } catch (error) {
    console.error('Could not load featured projects, using defaults.', error)
    return []
  }
}
