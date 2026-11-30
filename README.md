# AI PE Partners website

Existing v0 homepage, exported as a static Next.js website. Hosting uses Cloudflare Pages without a server runtime or paid add-ons.

## Build

Use Node.js 22 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
```

The deployable website is generated in `out/`; generated output is excluded from git.

## Deployments

- Production: https://aipepartners-site.pages.dev/
- Custom domains: https://aipepartners.com/ and https://www.aipepartners.com/
- Setup preview: https://cloudflare-setup.aipepartners-site.pages.dev/
- Cloudflare Pages project: `aipepartners-site`.
- Pushes to `main` build, validate TypeScript and navigation, and deploy automatically through GitHub Actions.
- Production uploads require the repository variable `CLOUDFLARE_PRODUCTION_ENABLED=true`, enabled after the owner's approval.
- Credentials: repository secret `CLOUDFLARE_API_TOKEN` and variable `CLOUDFLARE_ACCOUNT_ID`. Never commit the API token. Replace the secret when its configured expiration approaches; the user chose a 30-day token.
- Run `Cloudflare connection check` manually to verify the free plan, preserved DNS records, domain activation, HTTPS and inquiry target.
- `Connect approved custom domain` is a manually run setup workflow. Review current DNS before running it again; it never deletes records and stops on unexpected website DNS or mail records.

## Investor inquiries, email updates and the backend

The site is still a static export. Cloudflare Pages Functions in `functions/api/` add a small backend; `public/_routes.json` limits them to `/api/*`, so page views do not use the free function quota.

| Path | What it does |
| --- | --- |
| `POST /api/inquiry` | Stores an interest registration in D1, emails the owner, and sends an acknowledgement |
| `POST /api/subscribe` | Stores a pending subscriber and emails a confirmation link (double opt-in) |
| `GET /api/confirm?token=` | Confirms a subscription |
| `GET` / `POST /api/unsubscribe?token=` | GET shows the page with a button; POST unsubscribes |
| `GET /api/admin/export?type=leads\|subscribers` | CSV download; needs `Authorization: Bearer <ADMIN_TOKEN>` |
| `GET /api/health` | Shows which parts are configured (true/false only) |

Tables are created on first use. Abuse controls: same-site origin check, hidden honeypot field, 5 submissions per network address per hour, optional Turnstile.

Settings (GitHub repository → Settings → Secrets and variables → Actions; the deploy workflow copies them to Cloudflare):

| Name | Kind | Needed for |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | secret | Must include **Account > D1 > Edit** so the workflow can create and attach the `aipepartners-leads` database |
| `RESEND_API_KEY`, `MAIL_FROM` | secret, variable | Sending email (resend.com; `MAIL_FROM` like `AI PE Partners <updates@aipepartners.com>` on a domain verified in Resend) |
| `NOTIFY_EMAIL` | variable | Where new inquiries are sent (default `aipepartners@gmail.com`) |
| `ADMIN_TOKEN` | secret | CSV export; 24+ random characters |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | variable, secret | Optional human check on the forms |

Without the database the forms show an error with the email link. Without email settings, submissions are stored but no emails are sent.

Local test: `pnpm build && npx wrangler@4 pages dev out --d1 DB`.

Named service providers appear on the site only when listed in `vendor.partners` in `lib/content.ts`; list a firm only after a signed engagement. Regulatory registrations and firm disclosures are not shown yet; add them to `footer.disclosure` in `lib/content.ts` once the owner supplies them.

## DNS migration record — November 29, 2026

Registrar verified as Sav.com, LLC. Before migration the registrar used Sav Coming Soon Page mode and listed no custom DNS records. No MX or DNSSEC DS records were present. The parking website records were replaced; the original SPF and CAA were preserved.

| Name/type | Before Cloudflare |
| --- | --- |
| Apex NS | ns1-coming-soon.sav.com.; ns2-coming-soon.sav.com. |
| Apex SOA | ns1-coming-soon.sav.com. hostmaster.parklogic.com. 1 86400 7200 1209600 300 |
| Apex A | 162.4.84.253 |
| Apex AAAA | None |
| Apex MX | None |
| Apex TXT | v=spf1 -all |
| Apex CAA | 0 issue "letsencrypt.org" |
| Apex DS | None |
| www CNAME | None |

The observed record TTLs were 300 seconds. Raw before-migration snapshots are also stored in the artifacts of GitHub Actions run 46322702509 (30-day retention).

Cloudflare zone `86b0b82de516b71271bd8249726b0100` uses the free plan. Registrar nameservers were changed, with owner approval, to `dakota.ns.cloudflare.com` and `rosa.ns.cloudflare.com`. Apex and www CNAMEs target `aipepartners-site.pages.dev`; apex TXT SPF and CAA allow-list are retained. The Gmail inquiry address requires no changes to this domain's mail routing.

To restore the original parking service if needed, restore Sav Coming Soon Page mode or the original Sav nameservers. This would replace website routing; review DNS snapshots before any rollback.
