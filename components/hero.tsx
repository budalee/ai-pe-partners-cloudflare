'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { hero } from '@/lib/content'
import { AiMesh } from '@/components/ai-mesh'

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-navy">
      {/* CRE photography */}
      <Image
        src="/images/hero-cre.png"
        alt="Institutional commercial real estate district at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      {/* Tonal overlays for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />
      <div className="absolute inset-0 bg-navy/20" />

      {/* Subtle AI / data motif layer */}
      <div className="absolute inset-0 opacity-70">
        <AiMesh className="h-full w-full" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-20 pt-32 lg:px-10 lg:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-xs font-medium tracking-label text-[color:var(--cobalt)]"
        >
          {hero.eyebrow}
        </motion.p>

        <h1 className="max-w-5xl font-serif text-[clamp(2.75rem,6.5vw,6rem)] font-light leading-[1.02] tracking-tight text-navy-foreground text-balance">
          {hero.titleLines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-navy-foreground/75 text-pretty"
        >
          {hero.supporting}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8"
        >
          <a
            href={hero.ctaPrimary.href}
            className="group inline-flex items-center gap-2 bg-[color:var(--cobalt)] px-7 py-3.5 text-sm font-medium tracking-wide text-navy-foreground transition-colors hover:bg-[color:var(--cobalt)]/90"
          >
            {hero.ctaPrimary.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="group inline-flex items-center gap-1.5 border-b border-navy-foreground/40 pb-1 text-sm font-medium tracking-wide text-navy-foreground transition-colors hover:border-navy-foreground"
          >
            {hero.ctaSecondary.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute bottom-8 right-6 hidden items-center gap-3 lg:right-10 lg:flex"
      >
        <span className="text-[11px] tracking-label text-navy-foreground/50">SCROLL</span>
        <motion.span
          className="block h-10 w-px bg-navy-foreground/30"
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  )
}
