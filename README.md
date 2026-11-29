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

## Investor inquiries

The contact section links to `mailto:aipepartners@gmail.com?subject=Investor%20Inquiry`. It opens the visitor's email application; there is no server-side contact form. Footer regulatory registrations and firm disclosures still require owner-supplied content.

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
