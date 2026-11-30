import { Ctx, db, json } from '../../_lib'

const QUERIES: Record<string, string> = {
  leads: 'SELECT id, created_at, name, email, organization, investor_type, country, city, accredited, newsletter, status, message FROM leads ORDER BY id DESC LIMIT 5000',
  subscribers: 'SELECT id, email, status, source, created_at, confirmed_at, unsubscribed_at FROM subscribers ORDER BY id DESC LIMIT 5000',
}

async function sameSecret(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder()
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))])
  const p = new Uint8Array(x)
  const q = new Uint8Array(y)
  let diff = 0
  for (let i = 0; i < p.length; i++) diff |= p[i] ^ q[i]
  return diff === 0
}

function cell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value)
  // Stop spreadsheet apps from running a cell that starts like a formula.
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text
  return '"' + text.replace(/"/g, '""') + '"'
}

// CSV download for the owner: /api/admin/export?type=leads  with header  Authorization: Bearer <ADMIN_TOKEN>
export async function onRequestGet({ request, env }: Ctx): Promise<Response> {
  const auth = request.headers.get('authorization') || ''
  if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 24 || !(await sameSecret(auth, 'Bearer ' + env.ADMIN_TOKEN))) {
    return json({ ok: false, error: 'unauthorized' }, 401)
  }
  const type = new URL(request.url).searchParams.get('type') || 'leads'
  const sql = QUERIES[type]
  if (!sql) return json({ ok: false, error: 'unknown_type' }, 400)
  const database = await db(env)
  if (!database) return json({ ok: false, error: 'not_configured' }, 503)
  const { results } = await database.prepare(sql).all()
  const columns = sql.slice(7, sql.indexOf(' FROM')).split(', ')
  const lines = [columns.join(','), ...results.map((row) => columns.map((c) => cell(row[c])).join(','))]
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="${type}.csv"`,
      'cache-control': 'no-store',
    },
  })
}
