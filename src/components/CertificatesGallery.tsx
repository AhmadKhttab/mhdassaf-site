'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Item = { thumb: string; src: string; title: string }

export function CertificatesGallery({
  items,
  labels,
}: {
  items: Item[]
  labels: { prev: string; next: string; close: string }
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  const scrollTrack = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [active, step])

  return (
    <>
      <div className="certs__viewport">
        <button
          type="button"
          className="certs__nav certs__nav--prev"
          aria-label={labels.prev}
          onClick={() => scrollTrack(-1)}
        >
          ‹
        </button>

        <div className="certs__track" ref={trackRef}>
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              className="certs__item"
              aria-label={item.title}
              onClick={() => setActive(i)}
            >
              <img src={item.thumb} alt={item.title} loading="lazy" />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="certs__nav certs__nav--next"
          aria-label={labels.next}
          onClick={() => scrollTrack(1)}
        >
          ›
        </button>
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[active].title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="lightbox__btn lightbox__close"
            aria-label={labels.close}
            onClick={(e) => {
              e.stopPropagation()
              setActive(null)
            }}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox__btn"
            aria-label={labels.prev}
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
          >
            ‹
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={items[active].src} alt={items[active].title} />
            <figcaption>{items[active].title}</figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__btn"
            aria-label={labels.next}
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}
