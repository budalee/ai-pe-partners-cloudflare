// Shared helpers for the Pages Functions under /api.
// No dependencies: minimal local types stand in for the Cloudflare runtime types.

export interface D1Statement {
  bind(...values: unknown[]): D1Statement
  first<T = Record<string, unknown>>(): Promise<T | null>
  run(): Promise<{ success: boolean; meta: { changes?: number } }>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
}
export interface D1 {
  prepare(sql: string): D1Statement
  batch(statements: D1Statement[]): Promise<unknown[]>
}
export interface Env {
  DB?: D1
  RESEND_API_KEY?: string
  MAIL_FROM?: string
  NOTIFY_EMAIL?: string
  TURNSTILE_SECRET_KEY?: string
  ADMIN_TOKEN?: string
  SITE_URL?: string
}
export interface Ctx {
  request: Request
  env: Env
  waitUntil(promise: Promise<unknown>): void
}

export const SITE_NAME = 'AI PE Partners'
export const DEFAULT_SITE_URL = 'https://aipepartners.com'
export const DEFAULT_NOTIFY = 'aipepartners@gmail.com'
export const INVESTOR_TYPES = [
  'Institutional investor',
  'Family office',
  'Financial professional / advisor',
  'Accredited individual',
  'Other',
] as const

const ALLOWED_HOSTS = /^(aipepartners\.com|www\.aipepartners\.com|([a-z0-9-]+\.)?aipepartners-site\.pages\.dev|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$/

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

export function siteUrl(env: Env): string {
  return (env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
}

/** Browsers send Origin on cross-site and same-site POSTs; reject anything not from this site. */
export function originAllowed(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    return ALLOWED_HOSTS.test(new URL(origin).host)
  } catch {
    return false
  }
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  const length = Number(request.headers.get('content-length') || '0')
  if (length > 20_000) return null
  try {
    const text = await request.text()
    if (text.length > 20_000) return null
    const data = JSON.parse(text)
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null
  } catch {
    return null
  }
}

export function str(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max)
}

export function validEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email)
}

export function newToken(): string {
  const bytes = new Uint8Array(24)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function ipHash(request: Request): Promise<string> {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown'
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('aipe:' + ip))
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) => b.toString(16).padStart(2, '0')).join('')
}

let schemaReady = false
/** Creates the tables on first use, so no separate migration step is needed. */
export async function db(env: Env): Promise<D1 | null> {
  if (!env.DB) return null
  if (!schemaReady) {
    await env.DB.batch([
      env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS leads (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          created_at TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          organization TEXT NOT NULL DEFAULT '',
          investor_type TEXT NOT NULL,
          country TEXT NOT NULL,
          city TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL DEFAULT '',
          accredited INTEGER NOT NULL DEFAULT 0,
          newsletter INTEGER NOT NULL DEFAULT 0,
          ip_hash TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new'
        )`,
      ),
      env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS subscribers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT NOT NULL UNIQUE COLLATE NOCASE,
          status TEXT NOT NULL DEFAULT 'pending',
          token TEXT NOT NULL UNIQUE,
          source TEXT NOT NULL DEFAULT 'footer',
          created_at TEXT NOT NULL,
          confirmed_at TEXT,
          unsubscribed_at TEXT,
          ip_hash TEXT NOT NULL DEFAULT ''
        )`,
      ),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS leads_ip_time ON leads (ip_hash, created_at)'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS subscribers_ip_time ON subscribers (ip_hash, created_at)'),
    ])
    schemaReady = true
  }
  return env.DB
}

/** At most `limit` rows from one network address in the last hour. */
export async function rateLimited(database: D1, table: 'leads' | 'subscribers', hash: string, limit: number): Promise<boolean> {
  const since = new Date(Date.now() - 3_600_000).toISOString()
  const row = await database
    .prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ip_hash = ? AND created_at > ?`)
    .bind(hash, since)
    .first<{ n: number }>()
  return (row?.n ?? 0) >= limit
}

/** Verifies the Turnstile token only when a secret is configured. */
export async function humanCheck(env: Env, token: string, request: Request): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return true
  if (!token) return false
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token })
  const ip = request.headers.get('cf-connecting-ip')
  if (ip) body.set('remoteip', ip)
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
    const result = (await response.json()) as { success?: boolean }
    return result.success === true
  } catch {
    return false
  }
}

export interface Mail {
  to: string
  subject: string
  text: string
  replyTo?: string
  headers?: Record<string, string>
}

/** Sends through Resend when RESEND_API_KEY and MAIL_FROM are set. Returns false when not configured or on failure. */
export async function sendMail(env: Env, mail: Mail): Promise<boolean> {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) return false
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [mail.to],
        subject: mail.subject,
        text: mail.text,
        reply_to: mail.replyTo,
        headers: mail.headers,
      }),
    })
    return response.ok
  } catch {
    return false
  }
}

export const MAIL_FOOTER =
  '\n\n--\nAI PE Partners\nThis message is for informational purposes only and is not an offer to sell or a solicitation of an offer to buy any security.'

/** Creates or refreshes a pending subscriber and emails the confirmation link. */
export async function startSubscription(env: Env, database: D1, email: string, source: string, hash: string): Promise<'sent' | 'stored' | 'already'> {
  const existing = await database.prepare('SELECT status, token FROM subscribers WHERE email = ?').bind(email).first<{ status: string; token: string }>()
  if (existing?.status === 'confirmed') return 'already'
  const token = existing?.token || newToken()
  const now = new Date().toISOString()
  if (existing) {
    await database.prepare("UPDATE subscribers SET status = 'pending', unsubscribed_at = NULL WHERE email = ?").bind(email).run()
  } else {
    await database
      .prepare("INSERT INTO subscribers (email, status, token, source, created_at, ip_hash) VALUES (?, 'pending', ?, ?, ?, ?)")
      .bind(email, token, source, now, hash)
      .run()
  }
  const base = siteUrl(env)
  const sent = await sendMail(env, {
    to: email,
    subject: 'Confirm your subscription to AI PE Partners updates',
    text:
      'Please confirm that you want to receive updates from AI PE Partners:\n\n' +
      `${base}/api/confirm?token=${token}\n\n` +
      'If you did not request this, ignore this email and you will not be subscribed.' +
      MAIL_FOOTER,
  })
  return sent ? 'sent' : 'stored'
}
