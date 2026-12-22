// One query returns the whole site in the same shape as the local content files,
// so lib/content.ts can validate both with the same Zod schema.
export const contentQuery = /* groq */ `{
  "site": *[_type == "siteSettings"][0]{
    name, shortName, role, tagline, description, location, timezone, email, cvPath,
    socials, employer, studio,
    hero{ greeting, title, subtitle, intro, "stats": stats[]{ value, label, "source": coalesce(source, "static") } },
    about{ paragraphs, skillsIntro, "portrait": select(defined(portrait.asset) => {
      "src": portrait.asset->url, "alt": coalesce(portrait.alt, ""),
      "width": portrait.asset->metadata.dimensions.width, "height": portrait.asset->metadata.dimensions.height
    }, null) },
    terminal, contact, github, clauduo, showClientResults
  },
  "experience": *[_type == "experience"] | order(orderRank asc){
    "id": coalesce(slug.current, _id), role, company, companyUrl, location, start,
    "end": select(current == true => null, end), summary,
    "bullets": coalesce(bullets, []), "kind": coalesce(kind, "role"), "tags": coalesce(tags, [])
  },
  "education": *[_type == "education"] | order(start desc){
    "id": coalesce(slug.current, _id), degree, school, location, start, end, "details": coalesce(details, [])
  },
  "skills": *[_type == "skillGroup"] | order(orderRank asc){ label, items[]{ name, icon } },
  "projects": *[_type == "project"]{
    "slug": slug.current, title, type, "featured": coalesce(featured, false), order, summary, tags, footer,
    kicker, disclaimer,
    "image": select(defined(image.card) || defined(cardImage.asset) => {
      "card": coalesce(cardImage.asset->url, image.card),
      "hero": coalesce(heroImage.asset->url, image.hero),
      "alt": coalesce(image.alt, title),
      "tall": coalesce(image.tall, false)
    }),
    "gallery": coalesce(gallery[]{ "src": coalesce(asset->url, src), alt, caption }, []),
    "links": coalesce(links, {}),
    caseStudy{ problem, built, role, stack, "results": coalesce(results, []), "notes": coalesce(notes, []) }
  },
  "services": *[_type == "service"] | order(orderRank asc){ title, body, icon },
  "kudos": *[_type == "kudos"]{ quote, name, org, "confirmed": coalesce(confirmed, false) }
}`;
