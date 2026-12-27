'use client'

import { useActionState } from 'react'
import { sendMessage, type ContactState } from './actions'

type Labels = {
  name: string
  email: string
  message: string
  send: string
  sending: string
  thanks: string
  errors: Record<string, string>
}

export function ContactForm({ locale, labels }: { locale: string; labels: Labels }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {
    ok: false,
  })

  if (state.ok) {
    return (
      <p className="contact-form__thanks" role="status">
        {labels.thanks}
      </p>
    )
  }

  return (
    <form action={action} className="contact-form">
      <input type="hidden" name="locale" value={locale} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="contact-form__trap"
      />

      <label>
        <span className="sr-only">{labels.name}</span>
        <input type="text" name="name" placeholder={labels.name} required maxLength={120} />
      </label>

      <label>
        <span className="sr-only">{labels.email}</span>
        <input type="email" name="email" placeholder={labels.email} required maxLength={160} />
      </label>

      <label>
        <span className="sr-only">{labels.message}</span>
        <textarea name="message" placeholder={labels.message} rows={6} required maxLength={5000} />
      </label>

      {state.error && (
        <p className="contact-form__error" role="alert">
          {labels.errors[state.error] ?? labels.errors.generic}
        </p>
      )}

      <button type="submit" className="btn-gold" disabled={pending}>
        {pending ? labels.sending : labels.send}
      </button>
    </form>
  )
}
