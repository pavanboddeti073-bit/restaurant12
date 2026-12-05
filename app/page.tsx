import { Assistant } from "@/components/site/assistant"
import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { Goals } from "@/components/site/goals"
import { Hero } from "@/components/site/hero"
import { Journey } from "@/components/site/journey"
import { Navbar } from "@/components/site/navbar"
import { Projects } from "@/components/site/projects"
import { ScrollProgress } from "@/components/site/scroll-progress"
import { Skills } from "@/components/site/skills"
import { Tools } from "@/components/site/tools"

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="bg-primary text-primary-foreground sr-only z-[70] rounded-md px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <Journey />
        <Goals />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  )
}
