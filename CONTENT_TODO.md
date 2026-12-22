# Content to confirm

Items that are hidden, use a fallback, or need a decision from Yuvraj. Nothing here
appears on the site until it is confirmed.

## Waiting on you

| # | Item | Current state | What's needed |
|---|---|---|---|
| 1 | Testimonials (Sarthak, Jayant) | Hidden. The Kudos section and nav link are removed, and the other sections are renumbered | Confirm that both people approved the exact wording, then set `confirmed: true` in `content/kudos.ts` |
| 2 | Portrait | The monogram panel shows instead (desktop only) | Send a photo. It goes in `public/` and `site.about.portrait` |
| 3 | `public/cv.pdf` | Made from the .docx with the phone number removed and LinkedIn changed to `/in/yuvraj-singh-rawal-b4159a257`. Two pages, no phone, no address | Review it before deploy |
| 4 | Project screenshots | 28 WebP files in `public/work/` (8 live client sites at 1440px, School ERP, Clauduo, DLP Shield) | Approve them. Re-capture with `pnpm capture` |
| 5 | "iSOC" | Left off the site | What does it refer to? A product, a course, or a security operations centre role? |
| 6 | ATS, HRMS, Verified Dating App | Typeset panels. Their folders had no screenshots | Send screenshots or a link if you want images |

## Facts that differ between sources

The CV was used wherever sources disagreed, except where you decided otherwise.

| Topic | Prompt | CV | On the site |
|---|---|---|---|
| LinkedIn | `/in/yuvraj-singh-rawal-b4159a257` | `/in/yuvraj-singh-rawal` | Prompt version (you confirmed it) |
| Mangalayan title | Founder | Founder & Freelance Software Developer | CV |
| Sanjivani Edge stack | React, Node, FastAPI, Postgres | Adds Python, API testing, code reviews, Git workflows | CV |
| B.Tech dates | 2022 – 2026 | Nov 2022 – Jun 2026 | CV |
| School ERP stack | NestJS, Next.js, Flutter, Postgres | Adds Prisma, Redis, Firebase, Docker, GitHub Actions | CV |
| School ERP start | not given | not given | Dec 2026 (you confirmed it) |
| Atomic House end date | not given | not given | Dec 2024 (you confirmed it) |
| HRMS stack | — | React, Node, Express, MongoDB | CV. **The code in `A:\HRMS` is NestJS, Next.js and PostgreSQL.** Which one should the site show? |

## Credibility flags

- **Mangalayan client results.** You confirmed "all", so the figures are shown. One
  switch turns them all off: `site.showClientResults` in `content/site.ts`.
- **Mangalayan tech stacks don't match the live sites.** The site lists what the live
  sites actually run: Satya Andaman and OWN Academy are WordPress + Elementor; Paschimi
  and Stahl Kitchens are Shopify.
- **The Journal Posh and KAVYA International** are static GitHub Pages sites. Mangalayan's
  claims about Stripe and CRM integrations on them don't fit that, so the site doesn't
  repeat them.
- **The Journal Posh's live logo is broken.** It shows the "Logo" alt text. Worth fixing
  on that site.
- **AuthCorp** is labelled "Prototype". Its detector, fusion and ingest services are
  empty, and the console's OCR is mocked. The README's "98.5% accuracy" and compliance
  claims are not repeated.
- **Clauduo installs:** the Marketplace reports 1 install (version 1.0.0). The installs
  stat stays hidden until it reaches 50, and the version updates on its own. The repo is
  at 1.0.1, so 1.0.1 may not be published yet.
- **School ERP screenshots** show seeded demo schools, as the case study notes.

## Follow-ups (not blocking)

- Mobile Lighthouse performance is 66 on a local production build; desktop is 99. The
  next gain would come from moving the inline skill icons into one SVG sprite file.
- Sanity is built but switched off. It has not been tested against a real project.
