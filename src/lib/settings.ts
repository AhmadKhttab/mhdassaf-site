import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/i18n'

export async function getSiteSettings(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug: 'site-settings', locale })
  } catch (error) {
    console.error('Could not load site settings, using defaults.', error)
    return null
  }
}
