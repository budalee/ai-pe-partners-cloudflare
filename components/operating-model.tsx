'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { operating } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { AiMesh } from '@/components/ai-mesh'

export function OperatingModel() {
  return (
    <section
      id="operating-model"
      className="relative overflow-hidden bg-navy text-navy-foreground"
    >
      <div className="absolute inset-0 opacity-40">
        <AiMesh className="h-full w-full" density={30} />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
              {operating.index}
            </span>
            <span className="text-xs font-medium tracking-label text-navy-foreground/50">
              {operating.eyebrow.toUpperCase()}
            </span>
          </div>
          <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2rem,4.6vw,4rem)] font-light leading-[1.05] tracking-tight text-balance">
            {operating.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/70 text-pretty">
            {operating.summary}
          </p>
        </Reveal>

        {/* Value chain */}
        <Reveal delay={0.1}>
          <div className="mt-16 border-y border-navy-foreground/15 py-10">
            <p className="mb-8 text-xs font-medium tracking-label text-navy-foreground/40">
              AUTONOMOUS VALUE CHAIN
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-5">
              {operating.chain.map((node, i) => (
                <div key={node} className="flex items-center gap-4">
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="font-serif text-lg font-light text-navy-foreground/90 md:text-xl"
                  >
                    {node}
                  </motion.span>
                  {i < operating.chain.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-[color:var(--cobalt)]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Pillars */}
        <div className="mt-16 grid gap-px border border-navy-foreground/12 bg-navy-foreground/12 md:grid-cols-3">
          {operating.pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1}>
              <div className="h-full bg-navy p-8 lg:p-10">
                <span className="font-serif text-sm font-light text-[color:var(--cobalt)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-serif text-2xl font-normal">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-navy-foreground/65">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
