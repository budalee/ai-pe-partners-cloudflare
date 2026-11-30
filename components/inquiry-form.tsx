'use client'

import { useEffect, useRef, useState } from 'react'

const INVESTOR_TYPES = [
  'Institutional investor',
  'Family office',
  'Financial professional / advisor',
  'Accredited individual',
  'Other',
]
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
const FALLBACK = 'mailto:aipepartners@gmail.com?subject=Investor%20Inquiry'

type State = 'idle' | 'sending' | 'done' | 'error'

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, options: Record<string, unknown>) => string; reset: (id?: string) => void }
  }
}

/** Loads the Cloudflare Turnstile check only when a site key was set at build time. */
export function useTurnstile() {
  const holder = useRef<HTMLDivElement>(null)
  const token = useRef('')
  const widget = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (!SITE_KEY || !holder.current) return
    const mount = () => {
      if (window.turnstile && holder.current && widget.current === undefined) {
        widget.current = window.turnstile.render(holder.current, {
          sitekey: SITE_KEY,
          theme: 'auto',
          callback: (value: string) => (token.current = value),
          'expired-callback': () => (token.current = ''),
        })
      }
    }
    if (window.turnstile) return mount()
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.onload = mount
    document.head.appendChild(script)
  }, [])
  const reset = () => {
    token.current = ''
    window.turnstile?.reset(widget.current)
  }
  return { holder, token, reset }
}

const field =
  'mt-2 block w-full rounded-none border border-navy-foreground/25 bg-navy-foreground/5 px-3.5 py-3 text-base text-navy-foreground placeholder:text-navy-foreground/40 focus:border-navy-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-foreground/40'
const label = 'block text-xs font-medium tracking-wide text-navy-foreground/80'

export function InquiryForm() {
  const [state, setState] = useState<State>('idle')
  const [problem, setProblem] = useState('')
  const { holder, token, reset } = useTurnstile()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setState('sending')
    setProblem('')
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          organization: form.get('organization'),
          investorType: form.get('investorType'),
          country: form.get('country'),
          city: form.get('city'),
          message: form.get('message'),
          accredited: form.get('accredited') === 'on',
          newsletter: form.get('newsletter') === 'on',
          consent: form.get('consent') === 'on',
          website: form.get('website'),
          turnstileToken: token.current,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (response.ok && result.ok) return setState('done')
      setProblem(
        result.error === 'validation'
          ? 'Please check the highlighted fields and try again.'
          : result.error === 'rate_limited'
            ? 'Too many requests from this network. Please try again in an hour or email us.'
            : result.error === 'verification_failed'
              ? 'The human check did not complete. Please try again.'
              : 'We could not submit the form. Please email us instead.',
      )
    } catch {
      setProblem('We could not submit the form. Please email us instead.')
    }
    reset()
    setState('error')
  }

  if (state === 'done') {
    return (
      <div role="status" className="border border-navy-foreground/25 bg-navy-foreground/5 p-8">
        <p className="font-serif text-2xl font-light">Thank you. Your interest is registered.</p>
        <p className="mt-3 text-sm leading-relaxed text-navy-foreground/70">
          We will reply by email. If you asked for updates, look for a confirmation email and select the link in it.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="border border-navy-foreground/20 bg-navy/60 p-6 backdrop-blur-sm sm:p-8" aria-describedby="inquiry-note">
      <p className="text-xs font-medium tracking-wide text-navy-foreground/70">REGISTER INTEREST</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Full name *
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email *
          <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Organization
          <input name="organization" maxLength={160} autoComplete="organization" className={field} />
        </label>
        <label className={label}>
          Country *
          <input name="country" required maxLength={80} autoComplete="country-name" className={field} />
        </label>
        <label className={label}>
          City
          <input name="city" maxLength={80} autoComplete="address-level2" className={field} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Investor type *
          <select name="investorType" required defaultValue="" className={field}>
            <option value="" disabled>
              Select one
            </option>
            {INVESTOR_TYPES.map((type) => (
              <option key={type} value={type} className="text-foreground">
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          Message
          <textarea name="message" rows={4} maxLength={4000} className={field} />
        </label>
      </div>

      {/* Hidden from people; automated form fillers complete it and are discarded. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 space-y-3 text-sm leading-relaxed text-navy-foreground/80">
        <label className="flex gap-3">
          <input name="accredited" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-current" />
          <span>I am an institutional investor or an accredited investor under the rules of my jurisdiction.</span>
        </label>
        <label className="flex gap-3">
          <input name="newsletter" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-current" />
          <span>Send me firm updates by email. I can unsubscribe at any time.</span>
        </label>
        <label className="flex gap-3">
          <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-current" />
          <span>
            I agree that AI PE Partners may store these details to respond to me, as described in the{' '}
            <a href="/privacy" className="underline underline-offset-4">
              Privacy Notice
            </a>
            . *
          </span>
        </label>
      </div>

      <div ref={holder} className="mt-6" />

      {problem && (
        <p role="alert" className="mt-6 text-sm text-navy-foreground">
          {problem}{' '}
          <a href={FALLBACK} className="underline underline-offset-4">
            aipepartners@gmail.com
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'sending'}
        className="mt-8 inline-flex min-h-12 items-center justify-center bg-navy-foreground px-8 text-sm font-medium tracking-wide text-navy transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Register interest'}
      </button>

      <p id="inquiry-note" className="mt-6 text-xs leading-relaxed text-navy-foreground/60">
        Registering interest is not an offer to sell or a solicitation of an offer to buy any security, and creates no commitment to
        invest.
      </p>
    </form>
  )
}
