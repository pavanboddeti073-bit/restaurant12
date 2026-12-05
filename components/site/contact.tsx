"use client"

import * as React from "react"
import { ArrowUpRight, Send } from "lucide-react"

import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { Button } from "@/components/ui/button"
import { contact } from "@/data/site"

const field =
  "bg-card border-input placeholder:text-muted-foreground focus-visible:border-primary w-full rounded-xl border px-4 py-3 text-base outline-none transition-colors"

export function Contact() {
  // No backend: the form opens the visitor's email app with the message filled in.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get("name") ?? "")
    const email = String(f.get("email") ?? "")
    const message = String(f.get("message") ?? "")
    const subject = encodeURIComponent("Hello from " + name)
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")")
    window.location.href = "mailto:" + contact.email + "?subject=" + subject + "&body=" + body
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeading
        index="07"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="text-primary">talk</span>
          </>
        }
        intro="Got an idea, advice, or a project to collaborate on? I'd love to hear from you."
      />

      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-8 lg:col-span-5">
          <div>
            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Email</p>
            <a
              href={"mailto:" + contact.email}
              className="hover:text-primary mt-2 inline-block text-xl font-bold break-all transition-colors md:text-2xl"
            >
              {contact.email}
            </a>
          </div>
          <ul className="space-y-3">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group hover:border-primary flex items-center justify-between rounded-xl border px-5 py-4 transition-colors"
                >
                  <span className="font-medium">{l.label}</span>
                  <ArrowUpRight
                    className="text-primary size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <input suppressHydrationWarning id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <input
                  suppressHydrationWarning
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                suppressHydrationWarning
                id="message"
                name="message"
                required
                rows={6}
                placeholder="What's on your mind?"
                className={field + " resize-y"}
              />
            </div>
            <Button type="submit" size="lg">
              Send message <Send />
            </Button>
            <p className="text-muted-foreground text-sm">This opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
