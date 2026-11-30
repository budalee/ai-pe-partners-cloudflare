import { site } from '@/lib/content'

/** Plain layout for notice pages (privacy, subscription status). */
export function SimplePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
          <a href="/" className="font-serif text-lg font-medium tracking-tight text-foreground">
            {site.wordmark}
          </a>
          <a href="/" className="text-sm text-foreground/80 underline-offset-4 hover:underline">
            Back to home
          </a>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <h1 className="font-serif text-4xl font-light tracking-tight text-foreground text-balance sm:text-5xl">{title}</h1>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/80 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </main>
      <footer className="border-t border-border">
        <p className="mx-auto max-w-3xl px-6 py-8 text-xs text-muted-foreground/70">
          &copy; {new Date().getFullYear()} {site.name}. For informational purposes only; not an offer to sell or a solicitation of an offer to buy any security.{' '}
          <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">
            Privacy Notice
          </a>{' '}
          &middot;{' '}
          <a href="/terms" className="underline underline-offset-4 hover:text-foreground">
            Terms of Use
          </a>
        </p>
      </footer>
    </>
  )
}
