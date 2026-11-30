import { Ctx, db, json } from '../_lib'

// Reports which parts are configured (true/false only, no values).
export async function onRequestGet({ env }: Ctx): Promise<Response> {
  let database = false
  try {
    database = (await db(env)) !== null
  } catch {
    database = false
  }
  return json({
    database,
    email: Boolean(env.RESEND_API_KEY && env.MAIL_FROM),
    humanCheck: Boolean(env.TURNSTILE_SECRET_KEY),
    adminExport: Boolean(env.ADMIN_TOKEN),
  })
}
