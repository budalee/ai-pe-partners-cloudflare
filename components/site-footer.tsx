import { footer, nav, site } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-serif text-xl font-medium tracking-tight text-foreground">
              {site.wordmark}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{site.fund}</p>
          </div>

          <div className="lg:col-span-4 lg:col-start-7">
            <p className="mb-5 text-xs font-medium tracking-label text-muted-foreground">
              NAVIGATE
            </p>
            <ul className="grid grid-cols-2 gap-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 lg:col-start-11">
            <p className="mb-5 text-xs font-medium tracking-label text-muted-foreground">
              LEGAL
            </p>
            <ul className="flex flex-col gap-3">
              {footer.legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-muted-foreground/70">
            {footer.disclosure}
          </p>
          <p className="mt-6 text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
