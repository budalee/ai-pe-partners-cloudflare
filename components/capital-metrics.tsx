import Image from 'next/image'
import { capital } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { CountUp } from '@/components/count-up'

export function CapitalMetrics() {
  return (
    <section id="capital-structure" className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-baseline gap-5">
              <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
                {capital.index}
              </span>
              <span className="text-xs font-medium tracking-label text-muted-foreground">
                {capital.eyebrow.toUpperCase()}
              </span>
            </div>
            <h2 className="mt-6 font-serif text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.03] tracking-tight text-foreground text-balance">
              {capital.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal delay={0.1}>
            <div className="relative aspect-[16/10] overflow-hidden bg-navy">
              <Image
                src="/images/capital-architecture.png"
                alt="Monumental institutional building facade conveying permanence"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-20 grid gap-px border-t border-border md:grid-cols-3 md:border-t-0">
        {capital.metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.12}>
            <div className="border-b border-border py-10 md:border-b-0 md:border-t md:pr-8 md:pt-12">
              <div className="flex items-start font-serif text-[clamp(3.5rem,8vw,6.25rem)] font-light leading-none tracking-tight text-foreground">
                {m.prefix && <span>{m.prefix}</span>}
                <CountUp value={m.value} />
                {m.valueEnd && (
                  <>
                    <span className="mx-1 text-muted-foreground/50">–</span>
                    <CountUp value={m.valueEnd} />
                  </>
                )}
                {m.suffix && <span>{m.suffix}</span>}
              </div>
              <p className="mt-5 text-sm font-medium tracking-label text-[color:var(--cobalt)]">
                {m.label.toUpperCase()}
              </p>
              <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
