import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { SpotlightCard } from "@/components/site/spotlight-card"
import { Badge } from "@/components/ui/badge"
import { projects } from "@/data/site"

export function Projects() {
  return (
    <section id="projects" className="border-y bg-[color-mix(in_oklab,var(--card)_60%,var(--background))]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Selected work, coming soon"
          intro="These cards are placeholders. Edit them in data/site.ts as you finish real projects."
        />

        <ul className="grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => {
            const body = (
              <SpotlightCard className="h-full p-6 md:p-7">
                <div className="flex h-full min-h-72 flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-primary text-5xl">0{i + 1}</span>
                    <Badge>{p.status}</Badge>
                  </div>
                  <h3 className="mt-auto pt-12 text-2xl font-bold">{p.title}</h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{p.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-2" aria-label="Tech used">
                      {p.stack.map((s) => (
                        <li key={s}>
                          <Badge variant="accent">{s}</Badge>
                        </li>
                      ))}
                    </ul>
                    {p.href ? <ArrowUpRight className="text-primary size-5 shrink-0" aria-hidden="true" /> : null}
                  </div>
                </div>
              </SpotlightCard>
            )
            return (
              <li key={p.title}>
                <Reveal delay={i * 90} className="h-full">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="block h-full rounded-2xl">
                      {body}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
