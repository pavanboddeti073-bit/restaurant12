import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { SpotlightCard } from "@/components/site/spotlight-card"
import { Badge } from "@/components/ui/badge"
import { skills } from "@/data/site"

export function Skills() {
  return (
    <section id="skills" className="border-y bg-[color-mix(in_oklab,var(--card)_60%,var(--background))]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="What I'm learning right now"
          intro="I'm early in the journey, so this is an honest list of what I'm studying — not a list of things I've mastered."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((s, i) => (
            <li key={s.name} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <Reveal delay={i * 80} className="h-full">
                <SpotlightCard className="h-full p-6 md:p-7">
                  <div className="flex items-start justify-between">
                    <span className="text-primary font-mono text-xs">0{i + 1}</span>
                    <Badge variant="accent">
                      <span className="bg-primary size-1.5 animate-pulse rounded-full" aria-hidden="true" />
                      Learning
                    </Badge>
                  </div>
                  <h3 className="font-display mt-10 text-2xl uppercase md:text-3xl">{s.name}</h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{s.blurb}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={s.name + " focus areas"}>
                    {s.focus.map((f) => (
                      <li key={f}>
                        <Badge>{f}</Badge>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
