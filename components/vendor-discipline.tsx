import { vendor } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function VendorDiscipline() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
      <Reveal>
        <div className="flex items-baseline gap-5">
          <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
            {vendor.index}
          </span>
          <span className="text-xs font-medium tracking-label text-muted-foreground">
            {vendor.eyebrow.toUpperCase()}
          </span>
        </div>
        <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1.06] tracking-tight text-foreground text-balance">
          {vendor.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-3">
        {vendor.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1}>
            <div className="h-full bg-card p-8 lg:p-10">
              <span className="font-serif text-sm font-light text-[color:var(--cobalt)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 font-serif text-2xl font-normal text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Institutional partners: shown only when engaged firms are listed */}
      {vendor.partners.length > 0 && (
      <Reveal delay={0.15}>
        <div className="mt-16 border-t border-border pt-10">
          <p className="mb-8 text-xs font-medium tracking-label text-muted-foreground">
            INSTITUTIONAL PARTNERS
          </p>
          <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
            {vendor.partners.map((p) => (
              <span
                key={p}
                className="font-serif text-xl font-light text-foreground/80 md:text-2xl"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="mt-8 max-w-xl text-sm italic leading-relaxed text-muted-foreground/70">
            {vendor.partnersNote}
          </p>
        </div>
      </Reveal>
      )}
    </section>
  )
}
