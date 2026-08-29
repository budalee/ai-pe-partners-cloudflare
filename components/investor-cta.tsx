'use client'

import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { finalCta } from '@/lib/content'
import { AiMesh } from '@/components/ai-mesh'

export function InvestorCta() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-navy-foreground/10 bg-navy text-navy-foreground"
    >
      <div className="absolute inset-0 opacity-50">
        <AiMesh className="h-full w-full" density={26} />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 py-28 lg:px-10 lg:py-44">
        <div className="max-w-4xl">
          <h2 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[1.02] tracking-tight text-balance">
            {finalCta.title.map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-navy-foreground/70 text-pretty"
          >
            {finalCta.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8"
          >
            <a
              href="mailto:investors@aipepartners.example"
              className="group inline-flex items-center gap-2 bg-[color:var(--cobalt)] px-8 py-4 text-sm font-medium tracking-wide text-navy-foreground transition-colors hover:bg-[color:var(--cobalt)]/90"
            >
              {finalCta.ctaPrimary.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={finalCta.ctaSecondary.href}
              className="group inline-flex items-center gap-1.5 border-b border-navy-foreground/40 pb-1 text-sm font-medium tracking-wide text-navy-foreground transition-colors hover:border-navy-foreground"
            >
              {finalCta.ctaSecondary.label}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
