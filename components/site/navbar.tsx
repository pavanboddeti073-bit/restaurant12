"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { navLinks, siteConfig } from "@/data/site"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState<string>("")
  const [scrolled, setScrolled] = React.useState(false)

  // Scroll spy: highlight the link for the section in the middle of the screen.
  React.useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      if (window.scrollY < 200) setActive("")
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  // Escape closes the mobile menu; lock body scroll while it's open.
  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300",
        scrolled || open ? "bg-background/80 border-b backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8"
      >
        <a href="#top" className="group flex items-center gap-2" aria-label={siteConfig.name + " — back to top"}>
          <span className="bg-primary text-primary-foreground font-display grid size-9 place-items-center rounded-full text-sm transition-transform group-hover:rotate-12">
            {siteConfig.initials}
          </span>
          <span className="hidden font-mono text-xs tracking-wider uppercase sm:block">
            {siteConfig.shortName}
            <span className="text-primary">.</span>dev
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={"#" + l.id}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                  active === l.id ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-primary absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-opacity",
                    active === l.id ? "opacity-100" : "opacity-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">Say hello</a>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

    </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="bg-background/95 fixed z-40 inset-x-0 top-16 bottom-0 overflow-y-auto backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 py-6">
          {navLinks.map((l, i) => (
            <li key={l.id} className="border-b">
              <a
                href={"#" + l.id}
                onClick={() => setOpen(false)}
                className="font-display flex items-baseline gap-4 py-4 text-3xl uppercase"
              >
                <span className="text-primary font-mono text-xs">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
