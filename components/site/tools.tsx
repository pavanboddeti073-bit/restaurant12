import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { tools } from "@/data/site"

export function Tools() {
  const flat = tools.flatMap((g) => g.items)

  return (
    <section id="tools" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Tools & technologies"
          title="My toolbox"
          intro="The tools and technologies I'm learning to work with. This list will grow as I do."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {tools.map((g, i) => (
            <Reveal key={g.group} delay={i * 90}>
              <div className="bg-card h-full rounded-2xl border p-6">
                <h3 className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">{g.group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="hover:bg-primary hover:text-primary-foreground hover:border-primary rounded-full border px-4 py-2 text-sm font-medium transition-colors"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={tools.length * 90}>
            <div className="text-muted-foreground flex h-full min-h-32 items-center justify-center rounded-2xl border border-dashed p-6 text-center text-sm">
              More tools coming as I learn them
            </div>
          </Reveal>
        </div>
      </div>

      {/* Decorative marquee — the real list is the one above. */}
      <div className="marquee mt-20 overflow-hidden border-y py-6" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...flat, ...flat].map((t, i) => (
                <span key={copy + "-" + i} className="font-display flex items-center text-4xl uppercase md:text-6xl">
                  <span className={i % 2 ? "text-primary" : "text-outline"}>{t}</span>
                  <span className="text-primary mx-6 text-2xl md:mx-10">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
