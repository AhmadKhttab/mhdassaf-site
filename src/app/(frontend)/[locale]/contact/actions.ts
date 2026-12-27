'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@/payload.config'

export type ContactState = { ok: boolean; error?: 'required' | 'email' | 'rate' | 'generic' }

const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Hidden trap field: real visitors leave it empty.
  if (String(formData.get('website') || '').trim()) return { ok: true }

  const name = String(formData.get('name') || '')
    .trim()
    .slice(0, 120)
  const email = String(formData.get('email') || '')
    .trim()
    .slice(0, 160)
  const message = String(formData.get('message') || '')
    .trim()
    .slice(0, 5000)
  const locale = String(formData.get('locale') || '').slice(0, 5)

  if (!name || !email || !message) return { ok: false, error: 'required' }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: 'email' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) return { ok: false, error: 'rate' }
  hits.set(ip, [...recent, now])

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'messages',
      data: { name, email, message, locale },
    })
    return { ok: true }
  } catch (error) {
    console.error('Could not save contact message.', error)
    return { ok: false, error: 'generic' }
  }
}
