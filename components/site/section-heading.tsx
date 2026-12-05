import * as React from "react"

import { Reveal } from "@/components/site/reveal"

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string
  eyebrow: string
  title: React.ReactNode
  intro?: string
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="text-primary flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
        <span className="bg-primary inline-block h-px w-10" aria-hidden="true" />
        {index} / {eyebrow}
      </p>
      <h2 className="font-display mt-5 max-w-4xl text-4xl leading-[0.98] tracking-tight uppercase sm:text-5xl md:text-7xl">
        {title}
      </h2>
      {intro ? (
        <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed md:text-lg">
          {intro}
        </p>
      ) : null}
    </Reveal>
  )
}
