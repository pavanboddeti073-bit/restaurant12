import { ArrowUp } from "lucide-react"

import { contact, navLinks, siteConfig } from "@/data/site"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="overflow-hidden border-t">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-3xl uppercase md:text-5xl">{siteConfig.tagline}</p>
            <p className="text-muted-foreground mt-4 max-w-md">
              {siteConfig.name} — {siteConfig.role}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Sections</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={"#" + l.id} className="hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={"mailto:" + contact.email} className="hover:text-primary break-all transition-colors">
                  Email
                </a>
              </li>
              {contact.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-display text-outline mt-16 -mb-[0.18em] text-[17vw] leading-none whitespace-nowrap uppercase select-none"
        >
          Pavan
        </p>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-sm md:px-8">
          <p className="text-muted-foreground">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a href="#top" className="hover:text-primary inline-flex items-center gap-2 transition-colors">
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
