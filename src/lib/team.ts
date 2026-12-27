import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/i18n'

export async function getTeamMembers(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'team-members',
      locale,
      depth: 1,
      sort: 'order',
      limit: 100,
    })
    return docs
  } catch (error) {
    console.error('Could not load team members.', error)
    return []
  }
}
