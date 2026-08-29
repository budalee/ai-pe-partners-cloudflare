import { problem } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function InvestmentProblem() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: index + headline */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-baseline gap-5">
              <span className="font-serif text-2xl font-light text-[color:var(--cobalt)]">
                {problem.index}
              </span>
              <span className="mt-1 h-px flex-1 bg-border" />
            </div>
            <h2 className="mt-8 font-serif text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.08] tracking-tight text-foreground text-balance">
              {problem.title}
            </h2>
          </Reveal>
        </div>

        {/* Right: intro + arguments */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <p className="max-w-xl text-xl leading-relaxed text-muted-foreground text-pretty">
              {problem.intro}
            </p>
          </Reveal>

          <div className="mt-14 flex flex-col">
            {problem.arguments.map((arg, i) => (
              <Reveal key={arg.heading} delay={0.15 + i * 0.1}>
                <div className="border-t border-border py-8">
                  <h3 className="font-serif text-2xl font-normal text-foreground">
                    {arg.heading}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                    {arg.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
