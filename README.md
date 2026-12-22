# Yuvraj Singh Rawal: portfolio

Personal site and case studies. Next.js 16 (App Router, Cache Components), React 19,
TypeScript, Tailwind CSS 4. The content is typed and checked with Zod. An optional
Sanity Studio is included but switched off.

The site needs no environment variables. With none set it builds and renders
completely: content comes from `content/`, the contact section shows an email button,
and live data falls back quietly when an API is unavailable.

## Run it

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Generates route types, then `tsc --noEmit` |
| `pnpm test` | Unit tests (Vitest) |
| `pnpm test:e2e` | End-to-end tests (Playwright, desktop and mobile). Run `pnpm build` first |
| `pnpm check` | Lint, typecheck, unit tests and build |
| `pnpm capture` | Re-captures screenshots of the live client sites into `public/work/` |
| `pnpm seed:sanity` | Copies the local content into a new Sanity project (see below) |

The first end-to-end run needs a browser: `pnpm exec playwright install chromium`.

## Where things live

```
content/        All site text and data: site, experience, education, skills, projects, services, kudos
lib/            Schemas, content loader, filters, terminal matcher, contact handler, live-data fetchers
components/     Sections, layout, terminal and UI pieces
app/            Routes: home, /work/[slug], /studio, /api/revalidate, OG images, sitemap, robots
public/work/    Project screenshots (WebP)
public/cv.pdf   The CV (phone number removed)
sanity/         Studio schemas, the GROQ query and the cached fetch
tests/          unit/ (Vitest) and e2e/ (Playwright)
scripts/        Screenshot capture, visual review and the Sanity seed
```

## Add or edit a project

1. Add an entry to `content/projects.ts`. The `ProjectInput` type and the Zod schema in
   `lib/schemas.ts` list every field. Slugs must be unique and use lowercase letters,
   digits and hyphens.
2. Images are optional. Put real screenshots in `public/work/` as WebP, and set `image`
   (card and hero) or `gallery`. Without an image, the card shows a typeset panel with
   the project name and the `kicker`.
3. Only include results you can back up. `site.showClientResults` turns all client
   figures on or off.
4. Run `pnpm test`. The content tests fail on duplicate slugs, a phone number, a
   placeholder email and similar mistakes.

The case study page, OG image, sitemap entry and filter counts all update from that one
entry. Unknown `/work/...` slugs return a real 404.

Other content follows the same pattern: experience in `content/experience.ts`, skills
in `content/skills.ts`, and so on. Quotes in `content/kudos.ts` render only with
`confirmed: true`. While none is confirmed, the Kudos section and its nav link are
hidden and the other sections are renumbered.

## Environment variables

Every variable is optional. See `.env.example`.

| Variable | Effect when set |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and OG images. Default `https://yuvrajys.vercel.app` |
| `RESEND_API_KEY` | Shows the contact form and sends messages through Resend |
| `CONTACT_FROM_EMAIL` | Sender address, on a domain verified in Resend. Default `onboarding@resend.dev` |
| `CONTACT_TO_EMAIL` | Recipient. Default: the email in `content/site.ts` |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limit shared across instances. Default: in-memory, 3 messages per 10 minutes per IP |
| `GITHUB_TOKEN` | Higher GitHub API limit for the repo panel |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Switches on Sanity: content is read from it, and `/studio` opens the Studio |
| `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity dataset and API version |
| `SANITY_API_READ_TOKEN` | Only for a private dataset |
| `SANITY_API_WRITE_TOKEN` | Only for `pnpm seed:sanity`. Keep it out of Vercel |
| `SANITY_REVALIDATE_SECRET` | Lets the Sanity webhook clear the content cache |

## Live data

- **GitHub panel:** shows only the repos in `site.github.allowlist`. Refreshes hourly.
  The panel hides itself if no repo loads.
- **Clauduo stats:** version and installs from the VS Code Marketplace, refreshed every
  six hours. The installs stat is hidden when unknown or below
  `site.clauduo.minInstallsToShow` (50).

Every request has a 6–8 second timeout, a Zod parser and a fallback.

## Sanity (optional)

1. Create a **new** project at sanity.io/manage. Do not reuse the Mangalayan project.
2. Add the site's URLs (localhost and production) as CORS origins with credentials.
3. Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, and `NEXT_PUBLIC_SANITY_DATASET` if it isn't
   `production`.
4. Seed it from the local files:
   `SANITY_API_WRITE_TOKEN=... pnpm seed:sanity -- --yes`.
   The script prints the project ID and refuses to run without `--yes`.
5. Add a webhook to `https://<site>/api/revalidate` with a secret, and set the same value
   as `SANITY_REVALIDATE_SECRET`.
6. Redeploy. Edit at `/studio`.

If the Sanity response fails validation or the fetch fails, the site falls back to the
local files and logs the reason.

## Deploy

The site targets Vercel. Import the repo, keep the default build settings
(`pnpm build`), add any optional variables, and deploy. Security headers, including a
CSP, are set in `next.config.ts`. `/studio` has its own looser CSP because the Studio
needs it.

## Privacy rules for this repo

- Never commit `.env*`, `source/`, `old-site/`, `_source/` or `PORTFOLIO_PROMPT.md`
  (all gitignored).
- Never publish a phone number or a street address, on the site or in `cv.pdf`.
