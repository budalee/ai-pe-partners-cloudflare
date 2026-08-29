'use client'

import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { structure } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function StructureDiagram() {
  return (
    <section className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
              {structure.index}
            </span>
            <span className="text-xs font-medium tracking-label text-muted-foreground">
              {structure.eyebrow.toUpperCase()}
            </span>
          </div>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1.06] tracking-tight text-foreground text-balance">
            {structure.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Diagram */}
          <div className="lg:col-span-5">
            <div className="flex flex-col items-stretch">
              {structure.diagram.map((node, i) => (
                <div key={node}>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    className={
                      i === structure.diagram.length - 1
                        ? 'flex items-center justify-center bg-navy px-6 py-7 text-center font-serif text-lg font-normal text-navy-foreground'
                        : 'flex items-center justify-center border border-border bg-card px-6 py-7 text-center font-serif text-lg font-normal text-foreground'
                    }
                  >
                    {node}
                  </motion.div>
                  {i < structure.diagram.length - 1 && (
                    <div className="flex justify-center py-3">
                      <ArrowDown className="h-5 w-5 text-[color:var(--cobalt)]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Advantages */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex flex-col">
              {structure.advantages.map((adv, i) => (
                <Reveal key={adv.title} delay={i * 0.1}>
                  <div className="border-t border-border py-8 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-8">
                    <h3 className="font-serif text-2xl font-normal text-foreground">{adv.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{adv.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-sm italic leading-relaxed text-muted-foreground/70">
              {structure.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
