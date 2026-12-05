import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero"
import { siteConfig } from "@/data/site"

/**
 * Wraps the supplied mascot hero. Colours are set for the dark / lime theme;
 * the `.hero-dark` class (see globals.css) flips the few light-only details.
 */
export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="hero-dark pt-16">
      <MascotPortfolioHero
        height="calc(100svh - 4rem)"
        minHeight="460px"
        index="AI/01"
        discipline="Aspiring developer"
        tagline={siteConfig.tagline}
        collection={["Learn", "Build"]}
        reel={["Automating things @ 2026", "AI & automation"]}
        year="B."
        initials="Pavan"
        badge="Hello"
        line2="Manikanta"
        line3="AI Dev"
        word="Build"
        verticalTag="Learn"
        bracketed="AI"
        seekingLabel="Learning*"
        seeking="Python / n8n"
        href="#about"
        services={["Python", "n8n", "ChatGPT", "Workflow automation"]}
        greetings={[
          "Hi! I'm Pavan's mascot.",
          "Learn. Build. Automate.",
          "Scroll down for projects.",
          "Okay, you can stop poking me :)",
        ]}
        accent="#c8ff2e"
        paper="#0a0b09"
        ink="#eef2e4"
        beanie="#c8ff2e"
        shirt="#2e3d14"
        tag="#f2f4ea"
      />
    </section>
  )
}
