import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/i18n'

export async function getServices(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'services',
      locale,
      depth: 1,
      sort: 'order',
      limit: 50,
    })
    return docs
  } catch (error) {
    console.error('Could not load services.', error)
    return []
  }
}
