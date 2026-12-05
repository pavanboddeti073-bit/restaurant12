import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { Badge } from "@/components/ui/badge"
import { journey } from "@/data/site"

export function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        index="05"
        eyebrow="Learning journey"
        title="One step at a time"
        intro="The path I'm following from beginner to building real automations."
      />

      <ol className="relative ml-3 border-l md:ml-0 md:border-l-0">
        {journey.map((j, i) => (
          <li key={j.step} className="relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-12 md:gap-8 md:pb-16 md:pl-0">
            <span
              aria-hidden="true"
              className="bg-background border-primary absolute top-2 -left-[7px] size-3.5 rounded-full border-2 md:hidden"
            />
            <Reveal className="md:col-span-3">
              <p className="font-display text-outline text-7xl leading-none md:text-8xl">{j.step}</p>
            </Reveal>
            <Reveal delay={100} className="md:col-span-9">
              <div className="md:border-t md:pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-bold md:text-3xl">{j.title}</h3>
                  <Badge variant={j.status === "Learning" ? "accent" : "outline"}>{j.status}</Badge>
                </div>
                <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-relaxed">{j.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
