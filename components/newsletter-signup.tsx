'use client'

import { useState } from 'react'
import { useTurnstile } from '@/components/inquiry-form'

type State = 'idle' | 'sending' | 'sent' | 'stored' | 'error'

export function NewsletterSignup() {
  const [state, setState] = useState<State>('idle')
  const { holder, token, reset } = useTurnstile()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setState('sending')
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          consent: form.get('consent') === 'on',
          website: form.get('website'),
          turnstileToken: token.current,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (response.ok && result.ok) return setState(result.confirmation === 'stored' ? 'stored' : 'sent')
    } catch {
      /* fall through to the error message */
    }
    reset()
    setState('error')
  }

  if (state === 'sent' || state === 'stored') {
    return (
      <p role="status" className="mt-8 max-w-md text-sm leading-relaxed text-foreground/80">
        {state === 'sent'
          ? 'Almost done. Check your inbox and select the confirmation link.'
          : 'Thank you. Your request is recorded and we will confirm it by email.'}
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="mt-8 max-w-md">
      <label htmlFor="newsletter-email" className="text-xs font-medium tracking-label text-muted-foreground">
        FIRM UPDATES BY EMAIL
      </label>
      <div className="mt-3 flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@firm.com"
          className="min-h-11 min-w-0 flex-1 rounded-none border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className="min-h-11 shrink-0 bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {state === 'sending' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-3 flex gap-2.5 text-xs leading-relaxed text-muted-foreground">
        <input name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          I agree to receive emails from AI PE Partners and to the{' '}
          <a href="/privacy" className="underline underline-offset-4">
            Privacy Notice
          </a>
          . Unsubscribe at any time.
        </span>
      </label>
      <div ref={holder} className="mt-3" />
      {state === 'error' && (
        <p role="alert" className="mt-3 text-xs text-destructive">
          We could not record that. Please check the address and try again.
        </p>
      )}
    </form>
  )
}
