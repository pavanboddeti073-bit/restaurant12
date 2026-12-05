import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { Badge } from "@/components/ui/badge"
import { about } from "@/data/site"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        index="01"
        eyebrow="About"
        title={
          <>
            Curious by default, <span className="text-primary">automating</span> by habit.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className={i === 0 ? "text-xl leading-relaxed md:text-2xl" : "text-muted-foreground text-lg leading-relaxed"}>
                {p}
              </p>
            </Reveal>
          ))}
          <Reveal delay={200}>
            <ul className="flex flex-wrap gap-2 pt-2" aria-label="Interests">
              {about.interests.map((i) => (
                <li key={i}>
                  <Badge variant="accent">{i}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-5">
          <dl className="bg-card divide-y rounded-2xl border">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 p-5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-muted-foreground font-mono text-xs tracking-wider uppercase">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
