import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { goals } from "@/data/site"

export function Goals() {
  return (
    <section id="goals" className="border-y bg-[color-mix(in_oklab,var(--card)_60%,var(--background))]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading
          index="06"
          eyebrow="Goals & future plans"
          title={
            <>
              Where I&apos;m <span className="text-primary">headed</span>
            </>
          }
        />

        <ul className="grid gap-5 md:grid-cols-3">
          {goals.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={i * 100} className="h-full">
                <article className="group bg-background hover:border-primary/60 relative h-full overflow-hidden rounded-2xl border p-7 transition-colors md:p-8">
                  <p className="text-primary font-mono text-xs tracking-[0.2em] uppercase">{g.horizon}</p>
                  <h3 className="font-display mt-8 text-2xl leading-tight uppercase md:text-3xl">{g.title}</h3>
                  <p className="text-muted-foreground mt-4 leading-relaxed">{g.text}</p>
                  <span
                    aria-hidden="true"
                    className="bg-primary absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
