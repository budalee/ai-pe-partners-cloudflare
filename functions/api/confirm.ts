import { Ctx, db, siteUrl, str } from '../_lib'

export async function onRequestGet({ request, env }: Ctx): Promise<Response> {
  const token = str(new URL(request.url).searchParams.get('token'), 64)
  const base = new URL(request.url).origin || siteUrl(env)
  const database = await db(env)
  let status = 'invalid'
  if (database && /^[0-9a-f]{48}$/.test(token)) {
    const result = await database
      .prepare("UPDATE subscribers SET status = 'confirmed', confirmed_at = ?, unsubscribed_at = NULL WHERE token = ? AND status IN ('pending', 'confirmed')")
      .bind(new Date().toISOString(), token)
      .run()
    if ((result.meta.changes ?? 0) > 0) status = 'confirmed'
  }
  return Response.redirect(`${base}/subscribed?status=${status}`, 303)
}
