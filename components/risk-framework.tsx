'use client'

import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { risk } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function RiskFramework() {
  return (
    <section className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-baseline gap-5">
                <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
                  {risk.index}
                </span>
                <span className="text-xs font-medium tracking-label text-muted-foreground">
                  {risk.eyebrow.toUpperCase()}
                </span>
              </div>
              <h2 className="mt-6 font-serif text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-[1.06] tracking-tight text-foreground text-balance">
                {risk.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="mt-8 max-w-md border-l-2 border-[color:var(--cobalt)] pl-6 text-xl font-normal leading-relaxed text-foreground text-pretty">
                {risk.statement}
              </p>
            </Reveal>

            {/* Decision chain */}
            <Reveal delay={0.15}>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
                {risk.layers.map((layer, i) => (
                  <div key={layer} className="flex items-center gap-3 sm:gap-2">
                    <span className="whitespace-nowrap border border-border bg-card px-4 py-3 text-center font-serif text-base text-foreground">
                      {layer}
                    </span>
                    {i < risk.layers.length - 1 && (
                      <Plus className="h-4 w-4 shrink-0 text-[color:var(--cobalt)]" />
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex flex-col">
              {risk.pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 0.1}>
                  <motion.div className="border-t border-border py-8 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-8">
                    <h3 className="font-serif text-2xl font-normal text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
