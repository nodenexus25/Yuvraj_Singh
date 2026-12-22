import type { SiteInput } from "@/lib/schemas";

export const site = {
  name: "Yuvraj Singh Rawal",
  shortName: "YSR",
  role: "Software Developer",
  tagline: "I ship full-stack products.",
  description:
    "Yuvraj Singh Rawal is a full-stack software developer in Noida, India, building web platforms end to end: database schema, API and the interface people use.",
  location: "Noida, India",
  timezone: "Asia/Kolkata",
  email: "yuvrajsinghrawal004@gmail.com",
  cvPath: "/cv.pdf",
  socials: {
    github: "https://github.com/nodenexus25",
    linkedin: "https://www.linkedin.com/in/yuvraj-singh-rawal-b4159a257/",
    x: "https://x.com/yuvrajsingh_o04",
  },
  employer: { name: "Sanjivani Edge", url: "https://sanjivaniedge.com" },
  studio: {
    name: "Mangalayan",
    url: "https://mangalayan.com",
    linkedin: "https://www.linkedin.com/company/144740923/",
  },
  hero: {
    greeting: "Hi, my name is",
    title: "Yuvraj Singh Rawal.",
    subtitle: "I ship full-stack products.",
    intro: [
      "I'm a software developer in Noida, India. I build web platforms end to end, from the database schema and API to the interface people actually use.",
      "I'm a Software Developer at [Sanjivani Edge](https://sanjivaniedge.com) and the founder of [Mangalayan](https://mangalayan.com), a design and engineering studio.",
    ],
    stats: [
      { value: "20+", label: "clients delivered" },
      { value: "125+", label: "API endpoints in my School ERP" },
      { value: "300+", label: "orders fulfilled by my first store" },
      { value: "", label: "live Clauduo installs", source: "clauduo-installs" },
    ],
  },
  about: {
    paragraphs: [
      "I started building websites for clients in 2023, and that work grew into [Mangalayan](https://mangalayan.com), my design and engineering studio. Since then I've delivered websites, web apps and online stores for more than 20 clients, and I own each one from the first requirements call through design, build, launch and support.",
      "Today I'm a Software Developer at [Sanjivani Edge](https://sanjivaniedge.com), building enterprise web applications with React, Node.js, FastAPI and PostgreSQL. In my own time I'm building a multi-tenant School ERP, where PostgreSQL row-level security keeps every school's data apart and a CI check blocks any API route that ships without a permission guard.",
      "I also come from security work: website penetration testing with tools like Burp Suite, practice labs on Metasploitable, and hands-on time with FortiSIEM. It shapes how I build. Authentication, access control and audit trails go in first, not last.",
    ],
    skillsIntro: "Here are the tools I reach for most:",
    portrait: null,
  },
  terminal: {
    currentWork: "Software Developer @ Sanjivani Edge; building a multi-tenant School ERP",
    openTo: "product builds, freelance projects, collaborations",
    suggestions: ["what do you build?", "tell me about mangalayan", "what's your stack?", "can i hire you?"],
  },
  contact: {
    heading: "Get In Touch",
    body: "Have a product to build, a site that needs work, or a question about something on this page? Send me a note. I read every message myself.",
  },
  github: { user: "nodenexus25", allowlist: ["clauduo", "Authcorp", "dlp-shield", "Digital-palace"] },
  clauduo: { marketplaceId: "Mangalayan.clauduo", minInstallsToShow: 50 },
  showClientResults: true,
} satisfies SiteInput;
