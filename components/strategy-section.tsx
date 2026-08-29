'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { strategy } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function StrategySection() {
  const [active, setActive] = useState(0)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="strategy" className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
        <Reveal>
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
              {strategy.index}
            </span>
            <span className="text-xs font-medium tracking-label text-muted-foreground">
              {strategy.eyebrow.toUpperCase()}
            </span>
          </div>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1.06] tracking-tight text-foreground text-balance">
            {strategy.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {strategy.summary}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image with subtle parallax */}
          <div className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="relative aspect-[4/5] overflow-hidden bg-navy lg:sticky lg:top-28"
            >
              <motion.div style={{ y }} className="absolute inset-[-6%]">
                <Image
                  src="/images/strategy-property.png"
                  alt="Premium urban mixed-use commercial property"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-navy/10" />
            </div>
          </div>

          {/* Stacked strategy items */}
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="flex flex-col">
              {strategy.stages.map((stage, i) => (
                <li key={stage.index}>
                  <Reveal delay={i * 0.08}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={cn(
                        'group block w-full border-t border-border py-9 text-left transition-colors',
                        i === strategy.stages.length - 1 && 'border-b',
                      )}
                    >
                      <div className="flex items-start gap-6">
                        <span
                          className={cn(
                            'font-serif text-lg font-light tabular-nums transition-colors',
                            active === i
                              ? 'text-[color:var(--cobalt)]'
                              : 'text-muted-foreground/60',
                          )}
                        >
                          {stage.index}
                        </span>
                        <div className="flex-1">
                          <h3
                            className={cn(
                              'font-serif text-2xl font-normal transition-colors md:text-[1.75rem]',
                              active === i ? 'text-foreground' : 'text-foreground/70',
                            )}
                          >
                            {stage.title}
                          </h3>
                          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                            {stage.body}
                          </p>
                        </div>
                      </div>
                      <span className="mt-6 block h-px w-full bg-border">
                        <motion.span
                          className="block h-px bg-[color:var(--cobalt)]"
                          initial={false}
                          animate={{ scaleX: active === i ? 1 : 0 }}
                          style={{ transformOrigin: 'left' }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
