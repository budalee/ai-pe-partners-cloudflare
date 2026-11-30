'use client'

import { useEffect, useState } from 'react'

/** Reads ?status= or ?token= from the address bar; these pages are static, so this runs in the browser. */
export function SubscriptionStatus({ mode }: { mode: 'confirm' | 'unsubscribe' }) {
  const [params, setParams] = useState<URLSearchParams | null>(null)
  const [result, setResult] = useState<'idle' | 'working' | 'done' | 'failed'>('idle')
  useEffect(() => setParams(new URLSearchParams(window.location.search)), [])

  if (!params) return <p>Loading…</p>

  if (mode === 'confirm') {
    return params.get('status') === 'confirmed' ? (
      <p role="status">Your subscription is confirmed. Thank you.</p>
    ) : (
      <p role="alert">
        This confirmation link is not valid or has already been used after unsubscribing. You can subscribe again from the{' '}
        <a href="/">home page</a>.
      </p>
    )
  }

  const token = params.get('token') || ''
  async function unsubscribe() {
    setResult('working')
    try {
      const response = await fetch('/api/unsubscribe?token=' + encodeURIComponent(token), { method: 'POST' })
      setResult(response.ok ? 'done' : 'failed')
    } catch {
      setResult('failed')
    }
  }

  if (result === 'done') return <p role="status">You are unsubscribed. We will not send you further updates.</p>
  return (
    <>
      <p>Select the button to stop receiving email updates from AI PE Partners.</p>
      <button
        type="button"
        onClick={unsubscribe}
        disabled={result === 'working' || !token}
        className="min-h-12 bg-primary px-8 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {result === 'working' ? 'Working…' : 'Unsubscribe'}
      </button>
      {(result === 'failed' || !token) && (
        <p role="alert">
          This unsubscribe link is not valid. Email <a href="mailto:aipepartners@gmail.com?subject=Unsubscribe">aipepartners@gmail.com</a>{' '}
          and we will remove you.
        </p>
      )}
    </>
  )
}
