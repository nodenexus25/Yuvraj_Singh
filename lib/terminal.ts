import type { Content } from "./schemas";
import { formatPeriod, hostname } from "./format";
import { countByFilter, sortProjects } from "./filters";

export type LineKind = "out" | "muted" | "accent" | "key" | "error";
export type Line = { kind: LineKind; text: string; href?: string; label?: string };
export type Reply = { lines: Line[]; clear?: boolean };

export const COMMANDS = ["help", "about", "work", "stack", "experience", "contact", "cv", "clear"] as const;
type Command = (typeof COMMANDS)[number];

type Intent =
  | "greeting"
  | "build"
  | "studio"
  | "stack"
  | "hire"
  | "experience"
  | "contact"
  | "education"
  | "location"
  | "security"
  | "clauduo"
  | "erp"
  | "cv"
  | "about";

/**
 * Keywords and synonyms per intent. Multi-word phrases score higher than single words.
 * Order matters only for ties: earlier intents win.
 */
const INTENTS: { intent: Intent; words: string[]; phrases?: string[] }[] = [
  { intent: "hire", words: ["hire", "hiring", "available", "availability", "freelance", "freelancing", "contract", "rates", "rate", "price", "pricing", "cost", "budget", "quote", "engage"], phrases: ["work with", "work together", "open to", "take on", "can i hire", "are you available"] },
  { intent: "studio", words: ["mangalayan", "studio", "agency", "startup", "founder", "founded", "company"], phrases: ["your company", "your studio"] },
  { intent: "clauduo", words: ["clauduo", "extension", "vscode", "marketplace"], phrases: ["vs code", "open source", "claude code"] },
  { intent: "erp", words: ["erp", "school", "schools", "tenant", "saas"], phrases: ["multi tenant", "school erp"] },
  { intent: "security", words: ["security", "pentest", "pentesting", "hacking", "owasp", "burp", "vulnerability", "vulnerabilities", "fortisiem", "metasploitable", "dlp", "forensics"], phrases: ["penetration testing", "pen testing", "security review"] },
  { intent: "stack", words: ["stack", "tech", "tools", "technologies", "technology", "languages", "language", "frameworks", "framework", "skills", "skill", "react", "nextjs", "node", "python", "postgres", "postgresql"], phrases: ["tech stack", "what do you use", "which tools"] },
  { intent: "build", words: ["build", "builds", "building", "built", "make", "create", "ship", "projects", "project", "portfolio", "products", "product"], phrases: ["what do you do", "what do you build", "show me"] },
  { intent: "experience", words: ["experience", "jobs", "job", "career", "worked", "employer", "intern", "internship", "sanjivani", "role", "background"], phrases: ["where have you worked", "work history"] },
  { intent: "education", words: ["education", "study", "studied", "college", "degree", "university", "btech", "graduate", "graduated"] },
  { intent: "location", words: ["where", "based", "location", "city", "timezone", "noida", "india", "remote"], phrases: ["time zone", "where are you"] },
  { intent: "cv", words: ["cv", "resume", "résumé"] },
  { intent: "contact", words: ["contact", "email", "mail", "reach", "linkedin", "github", "message", "touch"], phrases: ["get in touch", "talk to you"] },
  { intent: "about", words: ["who", "yourself", "bio", "intro"], phrases: ["about you", "tell me about yourself", "who are you"] },
  { intent: "greeting", words: ["hi", "hello", "hey", "namaste", "yo", "hola"] },
];

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/next\.js/g, "nextjs")
    .replace(/node\.js/g, "node")
    .replace(/[^a-z0-9é\s-]/g, " ")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Returns the best-matching intent, or null when nothing matches. Never guesses on zero score. */
export function matchIntent(input: string): Intent | null {
  const text = normalize(input);
  if (!text) return null;
  const tokens = new Set(text.split(" "));
  let best: { intent: Intent; score: number } | null = null;
  for (const { intent, words, phrases = [] } of INTENTS) {
    let score = 0;
    for (const w of words) if (tokens.has(w)) score += 1;
    for (const p of phrases) if (` ${text} `.includes(` ${p} `)) score += 2;
    // A greeting alone should not outrank a real question ("hi, can i hire you?").
    if (intent === "greeting" && tokens.size > 3) score = Math.min(score, 0.5);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  return best?.intent ?? null;
}

function isCommand(text: string): text is Command {
  return (COMMANDS as readonly string[]).includes(text);
}

const out = (text: string): Line => ({ kind: "out", text });
const muted = (text: string): Line => ({ kind: "muted", text });
const key = (label: string, text: string, href?: string): Line => ({ kind: "key", label, text, href });

export function whoami(content: Content): Line[] {
  const { site } = content;
  return [
    key("name", site.name),
    key("role", site.role),
    key("base", `${site.location} (UTC+5:30)`),
    key("now", site.terminal.currentWork),
    key("open_to", site.terminal.openTo),
  ];
}

function helpLines(): Line[] {
  return [
    out("Ask me anything in plain words, or use a command:"),
    key("about", "who I am"),
    key("work", "things I've built"),
    key("stack", "tools I use"),
    key("experience", "where I've worked"),
    key("contact", "how to reach me"),
    key("cv", "download my CV"),
    key("clear", "clear the screen"),
    muted("Tip: ↑ and ↓ recall earlier input."),
  ];
}

function contactLines(content: Content): Line[] {
  const { site } = content;
  return [
    key("email", site.email, `mailto:${site.email}`),
    key("linkedin", "yuvraj-singh-rawal", site.socials.linkedin),
    key("github", hostname(site.socials.github) + "/" + site.socials.github.split("/").pop(), site.socials.github),
    ...(site.socials.x ? [key("x", "@" + site.socials.x.split("/").pop(), site.socials.x)] : []),
  ];
}

function workLines(content: Content): Line[] {
  const projects = sortProjects(content.projects);
  const counts = countByFilter(projects);
  const featured = projects.filter((p) => p.featured);
  const lines: Line[] = [
    out(`${counts.all} projects: ${counts.product} products, ${counts.client} client builds, ${counts.security} in security and AI.`),
  ];
  for (const p of featured) lines.push(key(p.title, p.summary, `/work/${p.slug}`));
  lines.push(muted("Scroll to Work, or ask about a project by name."));
  return lines;
}

function stackLines(content: Content): Line[] {
  return content.skills.map((g) => key(g.label.toLowerCase(), g.items.map((i) => i.name).join(", ")));
}

function experienceLines(content: Content): Line[] {
  return content.experience
    .filter((e) => e.kind === "role")
    .map((e) => key(formatPeriod(e.start, e.end) || "earlier", `${e.role} @ ${e.company}`));
}

function aboutLines(content: Content): Line[] {
  const plain = content.site.hero.intro.map((p) => p.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
  return plain.map(out);
}

function studioLines(content: Content): Line[] {
  const studio = content.site.studio;
  const mangalayan = content.experience.find((e) => e.company === studio.name);
  return [
    out(`${studio.name} is my design and engineering studio${mangalayan?.start ? `, running since ${mangalayan.start}` : ""}.`),
    out(mangalayan?.summary ?? "We build websites, apps, SaaS platforms and brands."),
    out("We've delivered websites, web apps and e-commerce stores for 20+ clients."),
    key("site", hostname(studio.url), studio.url),
  ];
}

function hireLines(content: Content): Line[] {
  return [
    out(`Yes. I'm open to ${content.site.terminal.openTo}.`),
    out("Tell me what you're building and when you need it:"),
    key("email", content.site.email, `mailto:${content.site.email}`),
    muted("Or use the contact form at the bottom of the page."),
  ];
}

function projectLines(content: Content, slug: string): Line[] {
  const p = content.projects.find((x) => x.slug === slug);
  if (!p) return fallback(content);
  const lines: Line[] = [out(p.summary), key("stack", p.caseStudy.stack.slice(0, 6).join(", "))];
  if (p.disclaimer) lines.push(muted(p.disclaimer));
  lines.push(key("more", `/work/${p.slug}`, `/work/${p.slug}`));
  return lines;
}

function fallback(content: Content): Line[] {
  return [
    out("I don't have an answer for that here, and I'd rather not guess."),
    out("Type help to see what I can answer, or ask me directly:"),
    key("email", content.site.email, `mailto:${content.site.email}`),
  ];
}

/** Turns one line of input into a reply. Pure and synchronous: no network, no LLM. */
export function respond(input: string, content: Content): Reply {
  const text = normalize(input);
  if (!text) return { lines: [] };
  if (text === "clear" || text === "cls") return { lines: [], clear: true };
  if (text === "whoami") return { lines: whoami(content) };
  if (text === "help" || text === "?" || text === "commands") return { lines: helpLines() };
  if (isCommand(text)) {
    switch (text) {
      case "about":
        return { lines: aboutLines(content) };
      case "work":
        return { lines: workLines(content) };
      case "stack":
        return { lines: stackLines(content) };
      case "experience":
        return { lines: experienceLines(content) };
      case "contact":
        return { lines: contactLines(content) };
      case "cv":
        return { lines: [out("Here's my CV (PDF):"), key("cv", content.site.cvPath, content.site.cvPath)] };
    }
  }

  switch (matchIntent(text)) {
    case "build":
      return { lines: workLines(content) };
    case "studio":
      return { lines: studioLines(content) };
    case "stack":
      return { lines: stackLines(content) };
    case "hire":
      return { lines: hireLines(content) };
    case "experience":
      return { lines: experienceLines(content) };
    case "contact":
      return { lines: contactLines(content) };
    case "education":
      return {
        lines: content.education.map((e) => key(formatPeriod(e.start, e.end), `${e.degree}, ${e.school}`)),
      };
    case "location":
      return { lines: [out(`I'm based in ${content.site.location} (UTC+5:30).`), muted("Ask how to reach me, or type contact.")] };
    case "security":
      return { lines: [...projectLines(content, "dlp-shield").slice(0, 1), out(content.site.about.paragraphs.at(-1)?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") ?? "")] };
    case "clauduo":
      return { lines: projectLines(content, "clauduo") };
    case "erp":
      return { lines: projectLines(content, "school-erp") };
    case "cv":
      return { lines: [out("Here's my CV (PDF):"), key("cv", content.site.cvPath, content.site.cvPath)] };
    case "about":
      return { lines: aboutLines(content) };
    case "greeting":
      return { lines: [out("Hello! Ask me what I build, or type help.")] };
    default:
      return { lines: fallback(content) };
  }
}
