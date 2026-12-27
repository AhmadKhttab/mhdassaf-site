import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from '@/i18n'

export async function getAboutPage(locale: Locale) {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug: 'about-page', locale, depth: 1 })
  } catch (error) {
    console.error('Could not load about page, using defaults.', error)
    return null
  }
}
