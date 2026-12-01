'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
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
                  initial={false}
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
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-navy-foreground/70 text-pretty"
          >
            {finalCta.supporting}
          </motion.p>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8"
          >
            <div className="min-w-0">
              <p className="mb-2 text-xs font-medium tracking-wide text-navy-foreground/70">
                INVESTOR INQUIRIES
              </p>
              <a
                href={finalCta.ctaPrimary.href}
                className="inline-block break-all border-b border-navy-foreground/40 pb-1 text-base font-medium text-navy-foreground transition-colors hover:border-navy-foreground"
              >
                {finalCta.ctaPrimary.label}
              </a>
            </div>
            <div className="min-w-0">
              <p className="mb-2 text-xs font-medium tracking-wide text-navy-foreground/70">
                PHONE
              </p>
              <a
                href={finalCta.phone.href}
                className="inline-block border-b border-navy-foreground/40 pb-1 text-base font-medium text-navy-foreground transition-colors hover:border-navy-foreground"
              >
                {finalCta.phone.label}
              </a>
              <p className="mt-2 text-xs text-navy-foreground/70">{finalCta.phone.note}</p>
            </div>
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
