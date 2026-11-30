import { Ctx, DEFAULT_NOTIFY, INVESTOR_TYPES, MAIL_FOOTER, db, humanCheck, ipHash, json, originAllowed, rateLimited, readJson, sendMail, startSubscription, str, validEmail } from '../_lib'

export async function onRequestPost({ request, env, waitUntil }: Ctx): Promise<Response> {
  if (!originAllowed(request)) return json({ ok: false, error: 'forbidden' }, 403)
  const data = await readJson(request)
  if (!data) return json({ ok: false, error: 'invalid_request' }, 400)

  // Honeypot: real visitors never fill this hidden field. Pretend success.
  if (str(data.website, 200)) return json({ ok: true })

  const lead = {
    name: str(data.name, 120),
    email: str(data.email, 254).toLowerCase(),
    organization: str(data.organization, 160),
    investorType: str(data.investorType, 60),
    country: str(data.country, 80),
    city: str(data.city, 80),
    message: str(data.message, 4000),
    accredited: data.accredited === true,
    newsletter: data.newsletter === true,
  }
  const fields: string[] = []
  if (!lead.name) fields.push('name')
  if (!validEmail(lead.email)) fields.push('email')
  if (!(INVESTOR_TYPES as readonly string[]).includes(lead.investorType)) fields.push('investorType')
  if (!lead.country) fields.push('country')
  if (data.consent !== true) fields.push('consent')
  if (fields.length) return json({ ok: false, error: 'validation', fields }, 422)

  const database = await db(env)
  if (!database) return json({ ok: false, error: 'not_configured' }, 503)
  if (!(await humanCheck(env, str(data.turnstileToken, 4000), request))) return json({ ok: false, error: 'verification_failed' }, 403)

  const hash = await ipHash(request)
  if (await rateLimited(database, 'leads', hash, 5)) return json({ ok: false, error: 'rate_limited' }, 429)

  const now = new Date().toISOString()
  await database
    .prepare('INSERT INTO leads (created_at, name, email, organization, investor_type, country, city, message, accredited, newsletter, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(now, lead.name, lead.email, lead.organization, lead.investorType, lead.country, lead.city, lead.message, lead.accredited ? 1 : 0, lead.newsletter ? 1 : 0, hash)
    .run()

  const followUp = async () => {
    await sendMail(env, {
      to: env.NOTIFY_EMAIL || DEFAULT_NOTIFY,
      replyTo: lead.email,
      subject: `New investor inquiry: ${lead.name} (${lead.investorType})`,
      text:
        `Name: ${lead.name}\nEmail: ${lead.email}\nOrganization: ${lead.organization || '-'}\n` +
        `Investor type: ${lead.investorType}\nCountry: ${lead.country}\nCity: ${lead.city || '-'}\n` +
        `Self-identified accredited/qualified: ${lead.accredited ? 'yes' : 'no'}\n` +
        `Asked for updates: ${lead.newsletter ? 'yes' : 'no'}\nReceived: ${now}\n\nMessage:\n${lead.message || '-'}`,
    })
    await sendMail(env, {
      to: lead.email,
      replyTo: env.NOTIFY_EMAIL || DEFAULT_NOTIFY,
      subject: 'We received your inquiry — AI PE Partners',
      text: `Dear ${lead.name},\n\nThank you for contacting AI PE Partners. We received your inquiry and will reply by email.` + MAIL_FOOTER,
    })
    if (lead.newsletter) await startSubscription(env, database, lead.email, 'inquiry', hash)
  }
  waitUntil(followUp().catch(() => undefined))

  return json({ ok: true })
}
