import { contentSchema, type Content, type Project } from "./schemas";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { kudos } from "@/content/kudos";
import { isSanityConfigured } from "@/sanity/env";
import { fetchSanityContent } from "@/sanity/lib/fetch";
import { sortProjects } from "./filters";

let localCache: Content | null = null;

/** Local content files, validated once. Throws at build time if a file is invalid. */
export function getLocalContent(): Content {
  if (!localCache) {
    localCache = contentSchema.parse({ site, experience, education, skills, projects, services, kudos });
  }
  return localCache;
}

/**
 * The single entry point components use. Returns Sanity content when it is configured and valid,
 * otherwise the local files. Both pass through the same Zod schema.
 */
export async function getContent(): Promise<Content> {
  if (!isSanityConfigured()) return getLocalContent();
  try {
    const remote = await fetchSanityContent();
    const parsed = contentSchema.safeParse(remote);
    if (parsed.success) return parsed.data;
    console.error("[content] Sanity content failed validation; using local files.", parsed.error.issues.slice(0, 5));
  } catch (error) {
    console.error("[content] Sanity fetch failed; using local files.", error);
  }
  return getLocalContent();
}

export async function getProjects(): Promise<Project[]> {
  return sortProjects((await getContent()).projects);
}

export async function getProject(slug: string): Promise<{ project: Project; next: Project } | null> {
  const list = await getProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: list[index], next: list[(index + 1) % list.length] };
}

export type SectionId =
  | "about"
  | "experience"
  | "education"
  | "work"
  | "services"
  | "open-source"
  | "kudos"
  | "contact";

export type Section = { id: SectionId; label: string; number: string };

const SECTION_LABELS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "open-source", label: "Open Source" },
  { id: "kudos", label: "Kudos" },
  { id: "contact", label: "Contact" },
];

/** Visible sections with their numbers. Kudos drops out (and the rest renumber) with no confirmed quotes. */
export function getSections(content: Content): Section[] {
  const hasKudos = content.kudos.some((k) => k.confirmed);
  return SECTION_LABELS.filter((s) => s.id !== "kudos" || hasKudos).map((s, i) => ({
    ...s,
    number: String(i + 1).padStart(2, "0"),
  }));
}

export function sectionNumber(sections: Section[], id: SectionId): string {
  return sections.find((s) => s.id === id)?.number ?? "";
}

export function confirmedKudos(content: Content) {
  return content.kudos.filter((k) => k.confirmed);
}
