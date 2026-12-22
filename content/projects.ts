import type { ProjectInput } from "@/lib/schemas";

// Adding a project: append an entry here (or create one in Sanity). No component changes needed.
// `type` drives the Work filter: product | client | security.
// Client result figures render only while site.showClientResults is true.

export const projects = [
  // ─── Products ───────────────────────────────────────────────────────────────
  {
    slug: "school-erp",
    title: "School ERP",
    type: "product",
    featured: true,
    order: 1,
    kicker: "Multi-tenant SaaS",
    summary:
      "A multi-tenant school ERP for Indian K-12 schools: one codebase for every school, with a web panel for staff and parents and an Android app.",
    tags: ["NestJS", "Next.js", "Flutter", "PostgreSQL"],
    footer: "In development",
    image: {
      card: "/work/school-erp.webp",
      hero: "/work/school-erp-hero.webp",
      alt: "School ERP attendance dashboard listing sections that still need marking",
      tall: true,
    },
    gallery: [
      { src: "/work/school-erp-hero.webp", alt: "Platform dashboard showing schools, plans and recent sign-ups", caption: "Super-admin platform dashboard" },
      { src: "/work/school-erp-attendance.webp", alt: "Attendance dashboard with unmarked sections and a 30-day chart", caption: "Daily attendance, with reminders for class teachers" },
      { src: "/work/school-erp-student.webp", alt: "Student profile with guardians, enrolment history and attendance", caption: "Student profile and parent sign-in" },
      { src: "/work/school-erp-golive.webp", alt: "Go-live checklist tracking a school's setup progress", caption: "Go-live checklist for new schools" },
    ],
    caseStudy: {
      problem:
        "Schools run admissions, attendance, fees and parent communication across spreadsheets and disconnected tools. I wanted one product that every school could use from the same codebase, without any school ever seeing another's data.",
      built: [
        "Architected a multi-tenant SaaS ERP that serves many schools from a single codebase, with a Flutter Android app and a web panel for administrators, principals, teachers and parents.",
        "Enforced tenant isolation with PostgreSQL row-level security across 30+ tables, separate database roles and per-request tenant context, verified by automated cross-tenant access tests.",
        "Built a permissions engine with role-based access and data scopes such as \"own sections\" and \"own children\", custom roles, module toggles per subscription plan, and a CI check that blocks any unprotected API route.",
        "Implemented phone OTP sign-in with rotating refresh tokens, token-reuse detection, TOTP two-factor authentication, rate limiting and audited super-admin impersonation.",
      ],
      role: "Founder and full-stack developer: product, architecture, backend, web and mobile.",
      stack: ["NestJS", "PostgreSQL", "Prisma", "Redis", "Next.js", "Flutter", "Firebase", "Docker", "GitHub Actions"],
      results: ["125+ REST endpoints", "318 automated tests", "About 94% test coverage"],
      notes: ["Started December 2026. Screenshots show seeded demo schools, not real school data."],
    },
  },
  {
    slug: "clauduo",
    title: "Clauduo",
    type: "product",
    featured: true,
    order: 2,
    kicker: "VS Code extension",
    summary:
      "A VS Code extension that gives each window its own Claude Code account while every account shares one conversation history.",
    tags: ["TypeScript", "VS Code API", "MIT"],
    footer: "Open source",
    disclaimer: "Unofficial. Not affiliated with Anthropic.",
    image: {
      card: "/work/clauduo.webp",
      hero: "/work/clauduo-hero.webp",
      alt: "Two VS Code windows signed in to two different Claude Code accounts side by side",
    },
    gallery: [
      { src: "/work/clauduo-status-bar.webp", alt: "Clauduo account indicator in the VS Code status bar", caption: "The active account, always visible in the status bar" },
      { src: "/work/clauduo-sidebar.webp", alt: "Clauduo sidebar listing saved accounts", caption: "Accounts sidebar" },
    ],
    links: {
      marketplace: "https://marketplace.visualstudio.com/items?itemName=Mangalayan.clauduo",
      site: "https://nodenexus25.github.io/clauduo/",
      code: "https://github.com/nodenexus25/clauduo",
    },
    caseStudy: {
      problem:
        "Claude Code keeps one login per computer. Anyone with a personal plan and a work seat has to log out and back in to switch, and can't keep both open at once. Separate config folders work in a terminal, but the VS Code panel ignores them, and they split chat history in two.",
      built: [
        "Gave each VS Code window its own Claude Code account, so work and personal accounts can run side by side.",
        "Kept one shared conversation history, so any account can resume any chat.",
        "Never edits Claude Code's settings or reads a token; uninstalling leaves the machine as it was.",
        "No network access, no telemetry and no runtime dependencies: about 2,000 lines anyone can read.",
        "Works in VS Code, and in Cursor, VSCodium and Windsurf via the .vsix release.",
      ],
      role: "Sole developer and publisher, under Mangalayan.",
      stack: ["TypeScript", "VS Code Extension API"],
      notes: ["Unofficial. Not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic."],
    },
  },
  {
    slug: "ats",
    title: "ATS & Recruitment CRM",
    type: "product",
    order: 3,
    kicker: "Multi-tenant SaaS",
    summary:
      "An applicant tracking system and recruitment CRM for staffing agencies, with JWT auth, role-based permissions, audit logs and Redis-backed queues.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    footer: "In development",
    caseStudy: {
      problem:
        "Recruiting firms juggle candidates, clients, jobs and placements across several tools, and their reports rarely agree with each other. They need one workspace per agency, with figures they can trust.",
      built: [
        "Multi-tenant workspaces with isolation enforced in the application layer and again by PostgreSQL row-level security.",
        "A request pipeline of throttling, JWT, tenant, CSRF and permission guards on every API route.",
        "JWT access and refresh tokens in httpOnly cookies, with refresh-token rotation, reuse detection and argon2id password hashing.",
        "Audit logging on every change, and Redis with BullMQ for caching, rate limits and background jobs such as email, resume parsing, imports and bulk actions.",
        "A single metrics layer behind every dashboard, report and export, tested so live, rolled-up and drill-down totals always match.",
      ],
      role: "Full-stack developer: architecture, API, web app and infrastructure.",
      stack: ["Next.js 15", "React 19", "NestJS 11", "PostgreSQL + pgvector", "Prisma", "Redis", "BullMQ", "S3-compatible storage", "Docker", "CI/CD"],
    },
  },
  {
    slug: "rajputana-digital-palace",
    title: "Rajputana Digital Palace",
    type: "product",
    order: 6,
    kicker: "Heritage archive",
    summary:
      "A multilingual archive of Rajasthan's dynasties, forts and legends, with searchable profiles and story pages.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
    footer: "Open source",
    links: { code: "https://github.com/nodenexus25/Digital-palace" },
    caseStudy: {
      problem:
        "The history of Rajputana's clans, forts and legends is scattered across books and sites that are hard to browse, and rarely available in Hindi or the regional languages.",
      built: [
        "Dynasty profiles for the major royal houses, with founders, notable rulers and legacy, plus search and filters.",
        "Fort and palace pages with architectural details and UNESCO heritage sites highlighted.",
        "Story pages for heroic sagas and foundation legends.",
        "Multi-language content in Hindi, English, Rajasthani and Gujarati, managed through Sanity.",
      ],
      role: "Designer and developer.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Leaflet"],
    },
  },
  {
    slug: "hrms",
    title: "HRMS",
    type: "product",
    order: 13,
    kicker: "HR platform",
    summary:
      "A full-stack HR management system for employee records, attendance, leave and payroll, with role-based access for admins, HR and employees.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    footer: "Full-stack",
    caseStudy: {
      problem: "HR teams track employees, attendance, leave and payroll in separate sheets, which means manual paperwork every month.",
      built: [
        "Employee records, attendance tracking, leave management and payroll calculation in one place.",
        "Role-based access for Admin, HR and Employee, with secure JWT login.",
        "Leave request and approval workflows with real-time status updates for employees and managers.",
        "Automated attendance tracking and monthly payroll calculation, and a dashboard of headcount, attendance and leave summaries.",
      ],
      role: "Full-stack developer.",
      stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    },
  },
  {
    slug: "verified-dating-app",
    title: "Verified Dating App",
    type: "product",
    order: 14,
    kicker: "Mobile app",
    summary:
      "A relationship-first dating app for Delhi NCR where every member is verified, with a few thoughtful matches a day instead of endless swiping.",
    tags: ["React Native", "Expo", "Supabase"],
    footer: "In development",
    caseStudy: {
      problem:
        "People looking for a serious relationship in NCR face fake profiles, endless swiping and conversations that go nowhere.",
      built: [
        "Phone verification plus a live selfie checked against profile photos, with every member 18 or older.",
        "A small set of daily matches based on shared intent, values and travel time across NCR rather than straight-line distance.",
        "Reply windows and a cap on open chats so conversations get attention, with a polite way to close a chat.",
        "Block and report from any profile or chat, reviewed by people through an admin panel.",
        "Database tests for row-level security, onboarding, verification, account deletion and rate limits.",
      ],
      role: "Full-stack and mobile developer.",
      stack: ["React Native", "Expo", "Expo Router", "Supabase", "NativeWind"],
      notes: ["The app's name and launch are not final yet."],
    },
  },

  // ─── Client work ────────────────────────────────────────────────────────────
  {
    slug: "satya-andaman",
    title: "Satya Andaman",
    type: "client",
    order: 4,
    summary:
      "A travel site for the Andaman & Nicobar Islands that turns browsing into booking enquiries for stays, activities and trips.",
    tags: ["WordPress", "Elementor"],
    footer: "Travel",
    image: { card: "/work/satya-andaman.webp", hero: "/work/satya-andaman-hero.webp", alt: "Satya Andaman home page with an aerial view of the resort", tall: true },
    links: { live: "https://satyaandaman.com", studio: "https://mangalayan.com/portfolio/satya-andaman" },
    caseStudy: {
      problem:
        "Travellers wanted to picture a whole Andaman trip, not one resort at a time, but packages, ferries, permits and dive bookings were scattered across messages and PDFs.",
      built: [
        "A site organised around the islands and the trip, with galleries for each stay and experience.",
        "Pages for accommodation, dining, activities and wellness, each leading to a booking enquiry.",
        "An enquiry flow that sends each request to the right person on the team.",
      ],
      role: "Delivered through Mangalayan: design, build and launch.",
      stack: ["WordPress", "Elementor"],
      results: ["Itinerary completion rate grew from 14% to 59%.", "Direct resort bookings rose 3.4x in the first 60 days after launch."],
    },
  },
  {
    slug: "the-grove-pushkar",
    title: "The Grove Pushkar",
    type: "client",
    order: 5,
    summary: "Website and direct booking for a five-suite boutique farmstay ten minutes from Pushkar Lake.",
    tags: ["Next.js", "React"],
    footer: "Hospitality",
    image: { card: "/work/the-grove-pushkar.webp", hero: "/work/the-grove-pushkar-hero.webp", alt: "The Grove Pushkar home page at dusk", tall: true },
    links: { live: "https://thegrovepushkar.com", studio: "https://mangalayan.com/portfolio/the-grove-pushkar" },
    caseStudy: {
      problem:
        "Most bookings came through travel agencies that take a large commission, and the farmstay's story had no home online that could win guests directly.",
      built: [
        "An editorial site that tells the property's story suite by suite.",
        "A direct booking flow with experiences guests can add to their stay.",
      ],
      role: "Delivered through Mangalayan: design, build and launch.",
      stack: ["Next.js", "React"],
      results: ["Direct booking share grew from 20% to 61% in three months.", "44% of direct bookings add an aperitivo or in-room experience."],
    },
  },
  {
    slug: "paschimi",
    title: "Paschimi",
    type: "client",
    order: 7,
    summary: "An online store for Indian ethnic wear: suit sets, co-ords and a plus-size range.",
    tags: ["Shopify"],
    footer: "E-commerce",
    image: { card: "/work/paschimi.webp", hero: "/work/paschimi-hero.webp", alt: "Paschimi storefront with a festive sale banner", tall: true },
    links: { live: "https://www.paschimi.in", studio: "https://mangalayan.com/portfolio/paschimi" },
    caseStudy: {
      problem:
        "Shoppers struggled to find the lookbook and the plus-size range, and product pages didn't show the craft behind each piece before the price.",
      built: [
        "A lookbook-first storefront with editorial collection pages.",
        "A dedicated plus-size edit, easy to reach from the home page.",
        "Product pages that explain the embroidery and craft behind each piece.",
      ],
      role: "Delivered through Mangalayan: design, build and launch.",
      stack: ["Shopify"],
      results: ["Product-page-to-cart conversion grew from 7% to 14.2%.", "Plus-size revenue share grew 3.1x in the first festive season."],
    },
  },
  {
    slug: "own-academy",
    title: "OWN Academy",
    type: "client",
    order: 8,
    summary: "Website for an experiential learning academy for ages 9 to 18, serving both parents and schools.",
    tags: ["WordPress", "Elementor"],
    footer: "Education",
    image: { card: "/work/own-academy.webp", hero: "/work/own-academy-hero.webp", alt: "OWN Academy home page with students at a workshop", tall: true },
    links: { live: "https://ownacademy.com", studio: "https://mangalayan.com/portfolio/own-academy" },
    caseStudy: {
      problem:
        "Parents browsing camps for a child and schools booking a programme for a whole grade landed on the same pages, and neither found their way quickly.",
      built: [
        "Separate journeys for students and parents and for schools, from the home page down.",
        "Programme and camp pages, and a form that routes each application to the right team.",
      ],
      role: "Delivered through Mangalayan: design, build and launch.",
      stack: ["WordPress", "Elementor"],
      results: ["Camp enrolment conversion rose 42% year on year.", "Qualified school-partnership enquiries grew 3x in the first semester after launch."],
    },
  },
  {
    slug: "stahl-kitchens",
    title: "Stahl Kitchens",
    type: "client",
    order: 9,
    summary: "The \"10 Years of Triply\" campaign microsite, explaining three-layer cookware to first-time buyers and seasoned cooks.",
    tags: ["Shopify"],
    footer: "Campaign microsite",
    image: { card: "/work/stahl-kitchens.webp", hero: "/work/stahl-kitchens-hero.webp", alt: "Stahl 10 Years of Triply campaign page with a steel pan", tall: true },
    links: { live: "https://stahlkitchens.com/pages/10-years-of-triply", studio: "https://mangalayan.com/portfolio/stahl-kitchens" },
    caseStudy: {
      problem:
        "For the tenth anniversary of its Triply range, Stahl needed one page that could explain the three-layer construction to a first-time buyer and convince an experienced cook to upgrade.",
      built: [
        "A scroll-led campaign page that walks through the three-layer construction.",
        "A set builder so shoppers can put together their own Triply set.",
      ],
      role: "Delivered through Mangalayan: design, build and launch.",
      stack: ["Shopify"],
      results: ["Signature Triply average order value grew 31% during the campaign.", "The set builder drove 46% of campaign-period revenue."],
    },
  },
  {
    slug: "sanjivani-group",
    title: "Sanjivani Group web platforms",
    type: "client",
    order: 10,
    summary:
      "Websites for the Sanjivani Group and its businesses: the group site, pharma, fisheries, chemicals, agriculture and Amrut.",
    tags: ["Next.js", "Sanity"],
    footer: "At Sanjivani Edge",
    image: { card: "/work/sanjivani-group.webp", hero: "/work/sanjivani-group-hero.webp", alt: "Sanjivani Edge home page", tall: true },
    links: { live: "https://sanjivaniedge.com" },
    caseStudy: {
      problem: "A group of businesses in different industries needed a consistent web presence, from the parent group down to each division.",
      built: [
        "The Sanjivani Edge group site.",
        "Division sites for pharma, fisheries, chemicals, agriculture and the Amrut food brand.",
      ],
      role: "Built as part of my role as a Software Developer at Sanjivani Edge.",
      stack: ["Next.js", "Sanity"],
    },
  },
  {
    slug: "journal-posh",
    title: "The Journal Posh",
    type: "client",
    order: 15,
    summary: "An online storefront for an artisan studio of handmade hampers, cards, journals and personalised gifts.",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    footer: "E-commerce",
    image: { card: "/work/journal-posh.webp", hero: "/work/journal-posh-hero.webp", alt: "The Journal Posh home page with a collage of handmade gifts", tall: true },
    links: { live: "https://nodenexus25.github.io/Posh/", studio: "https://mangalayan.com/portfolio/posh" },
    caseStudy: {
      problem:
        "An Instagram-first gift studio had no storefront of its own. Every order started in DMs, and personalisation options were buried in carousel posts.",
      built: [
        "A warm, editorial storefront that shows the full range in one place.",
        "Product and gallery pages that put personalisation front and centre.",
      ],
      role: "Delivered through Mangalayan: design and build.",
      stack: ["HTML", "CSS", "JavaScript", "GSAP"],
      results: ["First-month sales were 2.3x the Instagram DM channel.", "Personalisation attach rate grew from 19% to 52%."],
    },
  },
  {
    slug: "kavya-international",
    title: "KAVYA International",
    type: "client",
    order: 16,
    summary: "Website for a cloud services company covering AWS, Azure, GCP and OCI, with service pages and a quote request flow.",
    tags: ["Tailwind CSS", "JavaScript"],
    footer: "Corporate site",
    image: { card: "/work/kavya-international.webp", hero: "/work/kavya-international-hero.webp", alt: "KAVYA International home page about cloud computing services", tall: true },
    links: { live: "https://nodenexus25.github.io/KAVYA/", studio: "https://mangalayan.com/portfolio/kavya-international" },
    caseStudy: {
      problem:
        "The company's services were technical, and visitors couldn't tell migration, security, DevOps and managed services apart, so most leads needed a call just to scope.",
      built: [
        "Clear pages for each cloud practice.",
        "Registration and quote request forms that capture what a lead needs up front.",
      ],
      role: "Delivered through Mangalayan: design and build.",
      stack: ["Tailwind CSS", "JavaScript"],
      results: ["Lead qualification time fell from 3 days to 30 minutes.", "The 90-day pipeline grew 2.8x."],
    },
  },
  {
    slug: "retail-inventory",
    title: "Retail Inventory & Sales",
    type: "client",
    order: 17,
    kicker: "Business system",
    summary:
      "Inventory, billing and sales management for a retail chain with several outlets, from stock alerts to GST-compliant invoices.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    footer: "Client project",
    caseStudy: {
      problem: "A retail chain needed to see stock, billing and sales across every outlet in one system.",
      built: [
        "Real-time stock tracking with low-stock alerts and automated purchase orders to suppliers.",
        "A GST-compliant billing module with invoice generation and daily sales reconciliation.",
        "Role-based access for Admin, Store Manager and Cashier, with secure JWT login.",
        "A reporting dashboard of sales trends, top-selling products and stock movement by outlet.",
      ],
      role: "Full-stack developer.",
      stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    },
  },

  // ─── Security and AI ────────────────────────────────────────────────────────
  {
    slug: "dlp-shield",
    title: "DLP Shield",
    type: "security",
    order: 11,
    kicker: "Data loss prevention",
    summary:
      "A data loss prevention system that scans documents for Aadhaar and PAN numbers, AWS keys and other sensitive data, classifies text with DistilBERT and checks files with YARA rules.",
    tags: ["Python", "FastAPI", "Redis", "Docker"],
    footer: "Open source",
    image: { card: "/work/dlp-shield.webp", hero: "/work/dlp-shield-hero.webp", alt: "DLP Shield scan results table with sensitive, critical and safe files" },
    gallery: [{ src: "/work/dlp-shield-mobile.webp", alt: "DLP Shield scan results on a phone-sized screen", caption: "Responsive scan results" }],
    links: { code: "https://github.com/nodenexus25/dlp-shield" },
    caseStudy: {
      problem:
        "Sensitive data such as Aadhaar and PAN numbers, credentials and employee records leaks out through everyday documents long before anyone notices.",
      built: [
        "Document scanning for Aadhaar and PAN numbers, AWS keys, emails, phone numbers and other sensitive patterns.",
        "Text classification with a DistilBERT model, and malware checks with YARA rules.",
        "Connectors that scan Gmail and Google Drive, with alerts, leak tracking and login-attempt logging.",
        "A FastAPI backend with SQLAlchemy and Alembic migrations, Redis, and a Docker Compose deployment behind nginx.",
      ],
      role: "Developer: detection pipeline, backend and dashboard.",
      stack: ["Python", "FastAPI", "SQLAlchemy", "Redis", "DistilBERT (Transformers)", "YARA", "Docker", "nginx"],
    },
  },
  {
    slug: "authcorp",
    title: "AuthCorp",
    type: "security",
    order: 12,
    kicker: "Document forensics",
    summary:
      "A prototype for document forgery detection: an analyst console for uploading documents, reviewing forensic findings and scoring risk, backed by FastAPI services.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Docker"],
    footer: "Prototype",
    links: { code: "https://github.com/nodenexus25/Authcorp" },
    caseStudy: {
      problem:
        "Teams that verify identity and business documents need to spot forged or edited files, and to see why a document was flagged before they act on it.",
      built: [
        "A Next.js and TypeScript console for document upload, forensic analysis, risk intelligence and manual review.",
        "A FastAPI authentication service with JWT, bcrypt and Redis, and a FastAPI report service.",
        "A Docker Compose layout for PostgreSQL, Redis, MinIO object storage, Prometheus and Grafana, with slots for separate detector services.",
      ],
      role: "Developer: console, services and infrastructure.",
      stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis", "MinIO", "Docker Compose", "Prometheus", "Grafana"],
      notes: [
        "Work in progress: the image-forensics detectors (error level analysis, JPEG quantization, metadata) and the OCR service are set up in Docker Compose but not implemented yet, and the console's OCR currently runs on sample data.",
      ],
    },
  },
] satisfies ProjectInput[];
