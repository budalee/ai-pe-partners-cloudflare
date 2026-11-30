import { Ctx, db, json, str } from '../_lib'

// GET only forwards to the page with a button, so mail scanners that open links cannot unsubscribe anyone.
export async function onRequestGet({ request }: Ctx): Promise<Response> {
  const url = new URL(request.url)
  const token = str(url.searchParams.get('token'), 64)
  return Response.redirect(`${url.origin}/unsubscribe?token=${encodeURIComponent(token)}`, 303)
}

// POST performs it. Also serves one-click unsubscribe (RFC 8058) from mail clients.
export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  const token = str(new URL(request.url).searchParams.get('token'), 64)
  const database = await db(env)
  if (!database) return json({ ok: false, error: 'not_configured' }, 503)
  if (!/^[0-9a-f]{48}$/.test(token)) return json({ ok: false, error: 'invalid_token' }, 400)
  const result = await database
    .prepare("UPDATE subscribers SET status = 'unsubscribed', unsubscribed_at = ? WHERE token = ?")
    .bind(new Date().toISOString(), token)
    .run()
  if ((result.meta.changes ?? 0) === 0) return json({ ok: false, error: 'invalid_token' }, 400)
  return json({ ok: true })
}
