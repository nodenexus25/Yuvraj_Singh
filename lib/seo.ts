import type { Content, Project } from "./schemas";

const FALLBACK_URL = "https://yuvrajys.vercel.app";

/** Canonical origin, from NEXT_PUBLIC_SITE_URL. No trailing slash. */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return FALLBACK_URL;
  }
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl()).toString();
}

export function personJsonLd(content: Content) {
  const { site } = content;
  const current = content.experience.find((e) => e.end === null && e.kind === "role" && e.company !== site.studio.name);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl()}/#person`,
    name: site.name,
    url: siteUrl(),
    email: `mailto:${site.email}`,
    jobTitle: current?.role ?? site.role,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: site.employer.name, url: site.employer.url },
    alumniOf: content.education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
    knowsAbout: content.skills.flatMap((g) => g.items.map((i) => i.name)).slice(0, 30),
    sameAs: [site.socials.github, site.socials.linkedin, site.socials.x].filter((u): u is string => Boolean(u)),
  };
}

/** Mangalayan as an Organization whose founder is the Person above. */
export function studioJsonLd(content: Content) {
  const { site } = content;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.studio.name,
    url: site.studio.url,
    sameAs: [site.studio.linkedin],
    founder: { "@id": `${siteUrl()}/#person` },
  };
}

export function creativeWorkJsonLd(project: Project, content: Content) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    image: project.image?.hero || project.image?.card ? absoluteUrl(project.image.hero ?? project.image.card) : undefined,
    keywords: project.caseStudy.stack.join(", "),
    creator: { "@type": "Person", "@id": `${siteUrl()}/#person`, name: content.site.name },
    sameAs: [project.links.live, project.links.code, project.links.marketplace].filter(Boolean),
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
