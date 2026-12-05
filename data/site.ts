/**
 * ONE FILE TO EDIT.
 * Everything personal on the site lives here. Anything marked PLACEHOLDER is
 * a stand-in, not a real fact about Pavan — replace it with the real thing.
 */

export const siteConfig = {
  name: "B. Pavan Manikanta",
  shortName: "Pavan",
  initials: "PM",
  role: "Aspiring AI & Automation Developer",
  tagline: "Learn. Build. Automate.",
  description:
    "Portfolio of B. Pavan Manikanta, an aspiring AI & automation developer learning Python, n8n, ChatGPT, AI tools and workflow automation.",
  // Set NEXT_PUBLIC_SITE_URL in .env.local once you have a domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.example",
}

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "tools", label: "Tools" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "goals", label: "Goals" },
  { id: "contact", label: "Contact" },
] as const

export const about = {
  paragraphs: [
    "I'm B. Pavan Manikanta, an aspiring AI & automation developer. I'm learning Python, n8n, ChatGPT, AI tools and workflow automation — and I like turning repetitive work into systems that run on their own.",
    "I'm drawn to artificial intelligence, automation, programming, productivity and technology in general. This site is my public notebook: what I'm learning, what I'm building next, and where I'm headed.",
    // PLACEHOLDER: add your own story, location, education or anything else you want to share.
  ],
  facts: [
    { label: "Role", value: "Aspiring AI & Automation Developer" },
    { label: "Currently learning", value: "Python · n8n · ChatGPT · AI tools" },
    { label: "Focus", value: "Workflow automation" },
    { label: "Based in", value: "Your city, country (PLACEHOLDER)" },
  ],
  interests: [
    "Artificial Intelligence",
    "Automation",
    "Programming",
    "Productivity",
    "Technology",
  ],
}

export const skills = [
  {
    name: "Python",
    blurb: "Learning the language I'll use to script, glue and automate things.",
    focus: ["Fundamentals", "Scripting", "Problem solving"],
  },
  {
    name: "n8n",
    blurb: "Learning visual workflow automation — triggers, nodes and connecting apps.",
    focus: ["Workflows", "Triggers", "Integrations"],
  },
  {
    name: "ChatGPT",
    blurb: "Learning to prompt well and to use it as a thinking and building partner.",
    focus: ["Prompting", "Drafting", "Debugging help"],
  },
  {
    name: "AI Tools",
    blurb: "Exploring the AI tool landscape and what each one is actually good for.",
    focus: ["Exploration", "Comparison", "Practical use"],
  },
  {
    name: "Workflow Automation",
    blurb: "Learning to spot repetitive tasks and turn them into automated flows.",
    focus: ["Process thinking", "Automation design", "Productivity"],
  },
]

export const tools = [
  { group: "Language", items: ["Python"] },
  { group: "Automation", items: ["n8n", "Workflow automation"] },
  { group: "AI", items: ["ChatGPT", "AI tools"] },
  // PLACEHOLDER: add editors, version control, APIs, databases… as you actually start using them.
]

export const projects = [
  {
    title: "Your first project",
    description:
      "PLACEHOLDER — describe a small automation or script you build. What problem does it solve and how does it work?",
    stack: ["Python"],
    status: "Placeholder",
    href: undefined as string | undefined,
  },
  {
    title: "Your first n8n workflow",
    description:
      "PLACEHOLDER — a workflow that connects a few apps and saves you time. Add a screenshot or a short write-up when it's done.",
    stack: ["n8n"],
    status: "Placeholder",
    href: undefined as string | undefined,
  },
  {
    title: "Your AI-assisted build",
    description:
      "PLACEHOLDER — something you build with ChatGPT or other AI tools. Say what you made and what you learned.",
    stack: ["ChatGPT", "AI tools"],
    status: "Placeholder",
    href: undefined as string | undefined,
  },
]

export const journey = [
  {
    step: "01",
    title: "Python fundamentals",
    text: "Building the programming base: syntax, small scripts and learning to think in code.",
    status: "Learning",
  },
  {
    step: "02",
    title: "Workflow automation with n8n",
    text: "Learning how triggers, nodes and integrations come together into working automations.",
    status: "Learning",
  },
  {
    step: "03",
    title: "ChatGPT & AI tools",
    text: "Getting good at prompting and discovering which AI tools fit which jobs.",
    status: "Learning",
  },
  {
    step: "04",
    title: "Combine it all",
    text: "Using Python, n8n and AI together to build real, useful automations.",
    status: "Up next",
  },
]

export const goals = [
  {
    horizon: "Short term",
    title: "Ship the first projects",
    text: "Turn what I'm learning into small, finished projects and publish them here.",
  },
  {
    horizon: "Mid term",
    title: "Get confident with the stack",
    text: "Be comfortable building with Python, n8n and AI tools without a tutorial open.",
  },
  {
    horizon: "Long term",
    title: "Become an AI & automation developer",
    text: "Build automation and AI-powered systems that genuinely save people time.",
  },
  // PLACEHOLDER: edit these to match your real plans.
]

export const contact = {
  email: "your-email@example.com", // PLACEHOLDER
  links: [
    { label: "GitHub", href: "https://github.com/your-username" }, // PLACEHOLDER
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" }, // PLACEHOLDER
  ],
}
