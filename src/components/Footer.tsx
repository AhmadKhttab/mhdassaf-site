import Link from 'next/link'

type Locale = 'en' | 'ar'

export function Footer({
  locale,
  email,
  phone,
  labels,
}: {
  locale: Locale
  email: string
  phone: string
  labels: Record<string, string>
}) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link href={`/${locale}`}>
            <img src="/images/logo-transparent.png" alt="Mohammad Assaf Architect" />
          </Link>
        </div>

        <div>
          <h3 className="site-footer__title">{labels.contactTitle}</h3>
          <ul className="site-footer__list">
            <li>{labels.address}</li>
            <li>
              {labels.emailLabel}: <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li>
              {labels.mobileLabel}:{' '}
              <a href={`tel:${phone.replace(/\s/g, '')}`} dir="ltr" className="site-footer__phone">
                {phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__title">{labels.linksTitle}</h3>
          <ul className="site-footer__list site-footer__links">
            <li>
              <Link href={`/${locale}/about`}>{labels.about}</Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`}>{labels.contact}</Link>
            </li>
            <li>
              <Link href={`/${locale}/projects`}>{labels.projects}</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bar">
        © {year} {labels.copyright}
      </div>
    </footer>
  )
}
