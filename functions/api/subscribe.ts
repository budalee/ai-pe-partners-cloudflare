import { Ctx, db, humanCheck, ipHash, json, originAllowed, rateLimited, readJson, startSubscription, str, validEmail } from '../_lib'

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  if (!originAllowed(request)) return json({ ok: false, error: 'forbidden' }, 403)
  const data = await readJson(request)
  if (!data) return json({ ok: false, error: 'invalid_request' }, 400)
  if (str(data.website, 200)) return json({ ok: true, confirmation: 'sent' })

  const email = str(data.email, 254).toLowerCase()
  const fields: string[] = []
  if (!validEmail(email)) fields.push('email')
  if (data.consent !== true) fields.push('consent')
  if (fields.length) return json({ ok: false, error: 'validation', fields }, 422)

  const database = await db(env)
  if (!database) return json({ ok: false, error: 'not_configured' }, 503)
  if (!(await humanCheck(env, str(data.turnstileToken, 4000), request))) return json({ ok: false, error: 'verification_failed' }, 403)

  const hash = await ipHash(request)
  if (await rateLimited(database, 'subscribers', hash, 5)) return json({ ok: false, error: 'rate_limited' }, 429)

  const result = await startSubscription(env, database, email, 'footer', hash)
  // Same answer whether or not the address was already subscribed, so the form cannot be used to look people up.
  return json({ ok: true, confirmation: result === 'stored' ? 'stored' : 'sent' })
}
