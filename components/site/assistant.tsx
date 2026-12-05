"use client"

import * as React from "react"
import { ArrowRight, Mic, Send, Sparkles, Volume2, VolumeX, X } from "lucide-react"

import { about, contact, goals, journey, navLinks, projects, siteConfig, skills, tools } from "@/data/site"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ brain
   A small, honest, rule-based agent: it matches the question to an intent and
   answers ONLY from data/site.ts, so edit that file and the assistant updates.
   It is not connected to a live AI model (see the "who are you" intent). */

type Reply = { text: string; section?: string }

const list = (a: string[]) =>
  a.length <= 1 ? (a[0] ?? "") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]

const SUGGESTIONS = ["What is he learning?", "Show me the projects", "What are his goals?", "How can I contact him?"]

const GREETING =
  "Hi! I'm the AI assistant on " + siteConfig.shortName + "'s portfolio. Ask me about his skills, tools, projects, learning journey or goals. You can type, or tap the mic and talk to me."

function answer(raw: string): Reply {
  const q = raw.toLowerCase()
  const has = (re: RegExp) => re.test(q)

  if (has(/who are you|are you (an? )?(ai|bot|real|human)|are you (chat)?gpt|are you an? llm|language model|how do you work/))
    return {
      text:
        "I'm a small assistant built into this site. I answer from the information on this page, and I'm not connected to a live AI model yet. Ask me anything about " +
        siteConfig.shortName +
        "'s portfolio.",
    }
  if (has(/^\s*(hi|hello|hey|yo|hii+|good (morning|afternoon|evening))\b/))
    return { text: "Hello! Ask me about " + siteConfig.shortName + "'s skills, projects, journey, goals or how to contact him." }
  if (has(/\b(thanks|thank you|thx|cool|awesome|great|nice)\b/))
    return { text: "You're welcome! Anything else you'd like to know?" }
  if (has(/\b(help|what can you|options|menu)\b/))
    return { text: "I can tell you about his skills, tools, projects, learning journey, goals and contact details. I can also take you to any section. Try \"show me the projects\"." }

  if (has(/contact|email|mail|reach|linkedin|github|message|talk to|get in touch|social/)) {
    const placeholder = contact.email.includes("example")
      ? "He hasn't added his email yet, but the contact form at the bottom of the page is ready."
      : "You can email him at " + contact.email + "."
    return {
      text: placeholder + " You can also find him on " + list(contact.links.map((l) => l.label)) + ".",
      section: "contact",
    }
  }
  if (has(/hire|hiring|available|job|work with|collaborat|opportunit|open to/))
    return {
      text:
        siteConfig.shortName + " is an aspiring developer who is still learning, and he's keen to build real projects. The best way to start a conversation is the contact section.",
      section: "contact",
    }

  const named = skills.find((s) => q.includes(s.name.toLowerCase()))
  if (named)
    return {
      text: named.name + ": " + named.blurb + " Focus areas are " + list(named.focus.map((f) => f.toLowerCase())) + ".",
      section: "skills",
    }

  if (has(/project|built|build|portfolio work|made|demo/))
    return {
      text:
        "The projects section currently has " +
        projects.length +
        " placeholder cards: " +
        list(projects.map((p) => p.title)) +
        ". " +
        siteConfig.shortName +
        " hasn't published finished projects yet, and they'll appear there as he completes them.",
      section: "projects",
    }
  if (has(/journey|roadmap|path|steps?|timeline|progress|how did|started/))
    return {
      text: "His learning path has " + journey.length + " steps: " + list(journey.map((j) => j.title)) + ".",
      section: "journey",
    }
  if (has(/goal|future|plan|dream|aim|next|ambition|want to become/))
    return {
      text: goals.map((g) => g.horizon + ": " + g.title).join(". ") + ".",
      section: "goals",
    }
  if (has(/tool|tech|stack|technolog|use\b|software/))
    return {
      text: "The tools and technologies he's learning are " + list(tools.flatMap((g) => g.items)) + ".",
      section: "tools",
    }
  if (has(/skill|learn|know|study|good at|expert|language/))
    return {
      text: siteConfig.shortName + " is currently learning " + list(skills.map((s) => s.name)) + ". It's an honest list of what he's studying, not things he's mastered.",
      section: "skills",
    }
  if (has(/interest|hobb|like|passion|enjoy/))
    return { text: "He's interested in " + list(about.interests.map((i) => i.toLowerCase())) + ".", section: "about" }
  if (has(/tagline|motto|slogan/)) return { text: "His tagline is: " + siteConfig.tagline }
  if (has(/who|about|name|introduce|pavan|role|do you do|what does he do/))
    return {
      text: siteConfig.name + " is an " + siteConfig.role.toLowerCase() + ". " + about.paragraphs[0].replace(/^I'm [^,]+, an /, "He's an ").replace(/\bI'm\b/g, "he's").replace(/\bI like\b/g, "he likes"),
      section: "about",
    }

  return {
    text:
      "I'm not sure about that one. I can answer questions about " +
      siteConfig.shortName +
      "'s skills, tools, projects, learning journey, goals and contact details. Try one of the suggestions.",
  }
}

/* ----------------------------------------------------------------- speech */

type Recognizer = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  onresult: ((e: any) => void) | null
  onend: (() => void) | null
  onerror: (() => void) | null
}

function getRecognizerCtor(): (new () => Recognizer) | null {
  if (typeof window === "undefined") return null
  const w = window as any
  return w.SpeechRecognition || w.webkitSpeechRecognition || null
}

/* -------------------------------------------------------------- component */

type Msg = { id: number; role: "user" | "bot"; text: string; section?: string }

export function Assistant() {
  const [open, setOpen] = React.useState(false)
  const [msgs, setMsgs] = React.useState<Msg[]>([])
  const [input, setInput] = React.useState("")
  const [status, setStatus] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [voice, setVoice] = React.useState(true)
  const [speaking, setSpeaking] = React.useState(false)
  const [listening, setListening] = React.useState(false)
  const [canListen, setCanListen] = React.useState(false)

  const idRef = React.useRef(0)
  const timers = React.useRef<number[]>([])
  const rec = React.useRef<Recognizer | null>(null)
  const logRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const launcherRef = React.useRef<HTMLButtonElement>(null)
  const voiceRef = React.useRef(voice)
  voiceRef.current = voice

  React.useEffect(() => {
    setCanListen(getRecognizerCtor() !== null)
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t))
      timers.current.forEach((t) => window.clearInterval(t))
      rec.current?.stop()
      if ("speechSynthesis" in window) window.speechSynthesis.cancel()
    }
  }, [])

  // Keep the newest message in view.
  React.useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [msgs, status])

  const speak = React.useCallback((text: string) => {
    if (!voiceRef.current || !("speechSynthesis" in window)) return
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voices = synth.getVoices()
    u.voice = voices.find((v) => /en[-_](US|GB|IN)/i.test(v.lang) && /natural|google|samantha|aria|female/i.test(v.name)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null
    u.rate = 1.03
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    synth.speak(u)
  }, [])

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const botSay = React.useCallback(
    (reply: Reply, wantsNav: boolean) => {
      const id = ++idRef.current
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const finish = () => {
        setBusy(false)
        if (wantsNav && reply.section) {
          document.getElementById(reply.section)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
          if (window.innerWidth < 640) setOpen(false)
        }
      }
      speak(reply.text)
      if (reduced) {
        setMsgs((m) => [...m, { id, role: "bot", text: reply.text, section: reply.section }])
        finish()
        return
      }
      setMsgs((m) => [...m, { id, role: "bot", text: "", section: reply.section }])
      let i = 0
      const iv = window.setInterval(() => {
        i += 3
        setMsgs((m) => m.map((x) => (x.id === id ? { ...x, text: reply.text.slice(0, i) } : x)))
        if (i >= reply.text.length) {
          window.clearInterval(iv)
          finish()
        }
      }, 16)
      timers.current.push(iv)
    },
    [speak],
  )

  const ask = React.useCallback(
    (q: string) => {
      const text = q.trim()
      if (!text || busy) return
      setInput("")
      setMsgs((m) => [...m, { id: ++idRef.current, role: "user", text }])
      setBusy(true)
      const reply = answer(text)
      const wantsNav = /\b(show|take|go|open|scroll|navigate|jump|bring)\b/i.test(text)
      // Agent-style visible steps before the answer.
      setStatus("Reading your question…")
      later(() => setStatus("Searching the portfolio…"), 450)
      later(() => setStatus(wantsNav && reply.section ? "Preparing to navigate…" : "Writing the answer…"), 900)
      later(() => {
        setStatus(null)
        botSay(reply, wantsNav)
      }, 1300)
    },
    [busy, botSay],
  )

  const toggleOpen = () => {
    if (open) {
      setOpen(false)
      stopSpeaking()
      rec.current?.stop()
      launcherRef.current?.focus()
      return
    }
    setOpen(true)
    if (msgs.length === 0) {
      setMsgs([{ id: ++idRef.current, role: "bot", text: GREETING }])
      speak(GREETING)
    }
    later(() => inputRef.current?.focus(), 50)
  }

  const toggleMic = () => {
    if (listening) {
      rec.current?.stop()
      return
    }
    const Ctor = getRecognizerCtor()
    if (!Ctor) return
    stopSpeaking()
    const r = new Ctor()
    r.lang = "en-US"
    r.interimResults = true
    r.continuous = false
    r.onresult = (e: any) => {
      let t = ""
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript
      setInput(t)
      if (e.results[e.results.length - 1].isFinal) ask(t)
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    rec.current = r
    setListening(true)
    r.start()
  }

  const toggleVoice = () => {
    if (voice) stopSpeaking()
    setVoice((v) => !v)
  }

  return (
    <div className="fixed right-4 bottom-4 z-[80] sm:right-6 sm:bottom-6">
      {open ? (
        <section
          role="dialog"
          aria-label={siteConfig.shortName + "'s AI assistant"}
          onKeyDown={(e) => e.key === "Escape" && toggleOpen()}
          className="bg-card absolute right-0 bottom-16 flex h-[min(34rem,calc(100svh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
        >
          <header className="flex items-center gap-3 border-b px-4 py-3">
            <span
              aria-hidden="true"
              className={cn(
                "bg-primary text-primary-foreground font-display relative grid size-9 shrink-0 place-items-center rounded-full text-xs",
                speaking && "ring-primary/40 ring-4",
              )}
            >
              {speaking ? (
                <span className="flex h-4 items-end gap-0.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="bg-primary-foreground w-0.5 animate-pulse rounded-full" style={{ height: 6 + ((i * 5) % 10), animationDelay: i * 90 + "ms" }} />
                  ))}
                </span>
              ) : (
                "AI"
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{siteConfig.shortName}&apos;s AI assistant</p>
              <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px]">
                <span className="bg-primary size-1.5 rounded-full" aria-hidden="true" />
                {listening ? "Listening…" : speaking ? "Speaking…" : "Online"}
              </p>
            </div>
            <button
              type="button"
              suppressHydrationWarning
              onClick={toggleVoice}
              aria-pressed={voice}
              aria-label={voice ? "Turn voice off" : "Turn voice on"}
              className="text-muted-foreground hover:text-primary grid size-9 place-items-center rounded-full transition-colors"
            >
              {voice ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={toggleOpen}
              aria-label="Close assistant"
              className="text-muted-foreground hover:text-primary grid size-9 place-items-center rounded-full transition-colors"
            >
              <X className="size-4" />
            </button>
          </header>

          <div ref={logRef} role="log" aria-live="polite" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m) => (
              <div key={m.id} className={cn("flex flex-col gap-2", m.role === "user" ? "items-end" : "items-start")}>
                <p
                  className={cn(
                    "max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm font-medium" : "bg-secondary rounded-bl-sm",
                  )}
                >
                  {m.text}
                </p>
                {m.role === "bot" && m.section && m.text ? (
                  <a
                    href={"#" + m.section}
                    onClick={() => window.innerWidth < 640 && setOpen(false)}
                    className="text-primary hover:bg-primary/10 border-primary/40 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase transition-colors"
                  >
                    Go to {navLinks.find((n) => n.id === m.section)?.label ?? m.section} <ArrowRight className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ))}
            {status ? (
              <p className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
                <Sparkles className="text-primary size-3.5 animate-pulse" aria-hidden="true" />
                {status}
              </p>
            ) : null}
          </div>

          <div className="flex gap-2 overflow-x-auto px-4 pb-2" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                suppressHydrationWarning
                disabled={busy}
                onClick={() => ask(s)}
                className="hover:border-primary hover:text-primary shrink-0 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap transition-colors disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              ask(input)
            }}
            className="flex items-center gap-2 border-t p-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              suppressHydrationWarning
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? "Listening…" : "Ask me anything…"}
              autoComplete="off"
              className="bg-background placeholder:text-muted-foreground focus-visible:border-primary min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none"
            />
            {canListen ? (
              <button
                type="button"
                suppressHydrationWarning
                onClick={toggleMic}
                aria-pressed={listening}
                aria-label={listening ? "Stop listening" : "Talk to the assistant"}
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border transition-colors",
                  listening ? "bg-primary text-primary-foreground border-primary animate-pulse" : "hover:border-primary hover:text-primary",
                )}
              >
                <Mic className="size-4" />
              </button>
            ) : null}
            <button
              type="submit"
              suppressHydrationWarning
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="bg-primary text-primary-foreground grid size-10 shrink-0 place-items-center rounded-full transition-opacity disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        suppressHydrationWarning
        onClick={toggleOpen}
        aria-expanded={open}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="bg-primary text-primary-foreground relative flex h-14 items-center gap-2 rounded-full pr-5 pl-4 text-sm font-bold shadow-[0_10px_40px_-10px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-transform hover:-translate-y-0.5"
      >
        {!open ? <span aria-hidden="true" className="bg-primary absolute inset-0 -z-10 animate-ping rounded-full opacity-30" /> : null}
        {open ? <X className="size-5" /> : <Sparkles className="size-5" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask my AI"}</span>
      </button>
    </div>
  )
}
