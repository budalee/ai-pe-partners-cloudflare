import { governance } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function GovernanceArchitecture() {
  return (
    <section id="governance" className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
      <Reveal>
        <div className="flex items-baseline gap-5">
          <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
            {governance.index}
          </span>
          <span className="text-xs font-medium tracking-label text-muted-foreground">
            {governance.eyebrow.toUpperCase()}
          </span>
        </div>
        <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1.06] tracking-tight text-foreground text-balance">
          {governance.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>
      </Reveal>

      {/* Stacked institutional layers */}
      <div className="mt-16 flex flex-col">
        {governance.levels.map((lvl, i) => (
          <Reveal key={lvl.level} delay={i * 0.1}>
            <div className="group grid grid-cols-1 gap-6 border-t border-border py-10 transition-colors last:border-b md:grid-cols-12 md:items-baseline md:gap-8">
              <div className="md:col-span-3">
                <span className="text-xs font-medium tracking-label text-[color:var(--cobalt)]">
                  {lvl.level}
                </span>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-serif text-2xl font-normal text-foreground md:text-[1.75rem]">
                  {lvl.title}
                </h3>
              </div>
              <div className="md:col-span-4">
                <p className="leading-relaxed text-muted-foreground">{lvl.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
