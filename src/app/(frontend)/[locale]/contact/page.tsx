import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dict, isLocale } from '@/i18n'
import { getSiteSettings } from '@/lib/settings'
import { ArrowMark } from '@/components/ArrowMark'
import { ContactForm } from './ContactForm'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return {
    title: dict[locale].contact,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: '/en/contact', ar: '/ar/contact' },
    },
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dict[locale]
  const settings = await getSiteSettings(locale)

  const email = settings?.email || 'Architect@mhdassaf.net'
  const phone = settings?.phone || '+963 998 000 252'
  const address = settings?.address || t.address

  const saved =
    (settings as { social?: Record<string, string | null | undefined> } | null)?.social ?? {}
  const social = {
    instagram: saved.instagram || 'https://www.instagram.com/arch.mhd.assaf/',
    facebook: saved.facebook || 'https://www.facebook.com/Architect.Mohammad.assaf.office/',
    youtube: saved.youtube || 'https://www.youtube.com/@architectassafoffice',
    twitter: saved.twitter || '',
  }

  return (
    <main className="contact-page">
      <div className="contact-page__grid">
        <div className="contact-page__form">
          <h1 className="contact-page__title">
            <ArrowMark className="contact-page__mark" />
            {t.contact}
          </h1>

          <ContactForm
            locale={locale}
            labels={{
              name: t.formName,
              email: t.formEmail,
              message: t.formMessage,
              send: t.formSend,
              sending: t.formSending,
              thanks: t.formThanks,
              errors: {
                required: t.formErrRequired,
                email: t.formErrEmail,
                rate: t.formErrRate,
                generic: t.formErrGeneric,
              },
            }}
          />
        </div>

        <aside className="contact-info">
          <p className="contact-info__intro">{t.contactIntro}</p>

          <div className="contact-info__map">
            <img src="/images/contact-map.webp" alt="" />
          </div>

          <ul className="contact-info__list">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>{address}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
              <a
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                dir="ltr"
                className="contact-info__phone"
              >
                {phone}
              </a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          </ul>

          <div className="contact-social">
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="4.5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle cx="17" cy="7" r="0.7" fill="currentColor" />
                </svg>
              </a>
            )}
            {social.twitter && (
              <a
                href={social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="is-fill">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}
            {social.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 21v-8h2.5l.5-3h-3V8c0-1 .4-1.5 1.5-1.5H17V3.8a18 18 0 0 0-2-.1C12.7 3.7 11 5 11 7.6V10H8.5v3H11v8z" />
                </svg>
              </a>
            )}
            {social.youtube && (
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="6" width="18" height="12" rx="3.5" />
                  <path d="M10.5 9.5v5l4.3-2.5z" />
                </svg>
              </a>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}
