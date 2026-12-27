'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Locale = 'en' | 'ar'

const links = [
  { key: 'home', path: '' },
  { key: 'services', path: '/services' },
  { key: 'projects', path: '/projects' },
  { key: 'contact', path: '/contact' },
  { key: 'about', path: '/about' },
] as const

export function Header({ locale, labels }: { locale: Locale; labels: Record<string, string> }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const rest = pathname.replace(/^\/(en|ar)/, '')
  const other: Locale = locale === 'ar' ? 'en' : 'ar'

  const isActive = (path: string) =>
    path === '' ? rest === '' : rest === path || rest.startsWith(path + '/')

  // Close the mobile menu after navigating to another page.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close it with the Escape key.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href={`/${locale}`} className="site-header__logo">
          <img src="/images/logo-transparent.png" alt="Mohammad Assaf Architect" />
        </Link>

        <button
          type="button"
          className="site-nav__toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.key}
              href={`/${locale}${l.path}`}
              className={isActive(l.path) ? 'is-active' : undefined}
            >
              {labels[l.key]}
            </Link>
          ))}

          <button type="button" className="site-nav__search" aria-label={labels.search}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15.5 15.5L21 21" />
            </svg>
          </button>

          <Link href={`/${other}${rest}`} className="site-nav__lang">
            {labels.otherLang}
          </Link>
        </nav>
      </div>
    </header>
  )
}
