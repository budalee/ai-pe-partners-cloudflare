'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { thesis } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function InvestmentThesis() {
  return (
    <section
      id="thesis"
      className="border-t border-border bg-navy text-navy-foreground"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
              {thesis.index}
            </span>
            <span className="text-xs font-medium tracking-label text-navy-foreground/50">
              {thesis.eyebrow.toUpperCase()}
            </span>
          </div>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.04] tracking-tight text-balance">
            {thesis.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {thesis.pillars.map((pillar, i) => (
            <Reveal key={pillar.index} delay={i * 0.12}>
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-5xl font-light text-[color:var(--cobalt)]">
                    {pillar.index}
                  </span>
                  {i < thesis.pillars.length - 1 && (
                    <ArrowRight className="hidden h-5 w-5 text-navy-foreground/30 md:block" />
                  )}
                </div>
                <h3 className="mt-8 font-serif text-2xl font-normal md:text-[1.75rem]">
                  {pillar.title}
                </h3>
                <p className="mt-4 leading-relaxed text-navy-foreground/65">{pillar.body}</p>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="mt-8 block h-px w-full bg-navy-foreground/20"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
