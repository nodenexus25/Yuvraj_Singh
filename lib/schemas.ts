import { z } from "zod";

/** "YYYY-MM" or "YYYY" */
const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY or YYYY-MM");
const url = z.url();
const iconKey = z.string().min(1);
/** A path under /public, or an image uploaded to Sanity. */
const imageSrc = z.string().refine((s) => s.startsWith("/") || s.startsWith("https://cdn.sanity.io/"), "Use a /public path or a Sanity image");

export const linkSchema = z.object({ label: z.string().min(1), href: url });

export const statSchema = z
  .object({
    /** Leave empty for live stats; they are filled from the API at render time. */
    value: z.string(),
    label: z.string().min(1),
    /** Live stats are filled at request time; static ones always show. */
    source: z.enum(["static", "clauduo-installs"]).default("static"),
  })
  .refine((s) => s.source !== "static" || s.value.trim().length > 0, {
    message: "Static stats need a value",
    path: ["value"],
  });

export const siteSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  role: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  location: z.string().min(1),
  timezone: z.string().min(1),
  email: z.email(),
  cvPath: z.string().startsWith("/"),
  socials: z.object({ github: url, linkedin: url, x: url.optional() }),
  employer: z.object({ name: z.string(), url }),
  studio: z.object({ name: z.string(), url, linkedin: url }),
  hero: z.object({
    greeting: z.string(),
    title: z.string(),
    subtitle: z.string(),
    /** Paragraphs; inline links use [text](https://url) */
    intro: z.array(z.string()).min(1),
    stats: z.array(statSchema),
  }),
  about: z.object({
    paragraphs: z.array(z.string()).min(1),
    skillsIntro: z.string(),
    portrait: z.object({ src: imageSrc, alt: z.string(), width: z.number(), height: z.number() }).nullable(),
  }),
  terminal: z.object({ openTo: z.string(), currentWork: z.string(), suggestions: z.array(z.string()).min(1) }),
  contact: z.object({ heading: z.string(), body: z.string() }),
  github: z.object({ user: z.string(), allowlist: z.array(z.string()).min(1) }),
  clauduo: z.object({ marketplaceId: z.string(), minInstallsToShow: z.number().int().nonnegative() }),
  /** Show client result figures on cards and case studies. */
  showClientResults: z.boolean(),
});

export const experienceSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  companyUrl: url.optional(),
  location: z.string().optional(),
  start: yearMonth.optional(),
  /** null = present */
  end: yearMonth.nullable().optional(),
  summary: z.string().optional(),
  bullets: z.array(z.string()).default([]),
  kind: z.enum(["role", "earlier"]).default("role"),
  tags: z.array(z.string()).default([]),
});

export const educationSchema = z.object({
  id: z.string().min(1),
  degree: z.string().min(1),
  school: z.string().min(1),
  location: z.string().optional(),
  start: yearMonth,
  end: yearMonth,
  details: z.array(z.string()).default([]),
});

export const skillGroupSchema = z.object({
  label: z.string().min(1),
  items: z.array(z.object({ name: z.string().min(1), icon: iconKey })).min(1),
});

export const projectTypeSchema = z.enum(["product", "client", "security"]);

const imageSchema = z.object({ src: imageSrc, alt: z.string().min(1), caption: z.string().optional() });

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  type: projectTypeSchema,
  featured: z.boolean().default(false),
  order: z.number().int(),
  summary: z.string().min(1),
  tags: z.array(z.string()).min(1),
  footer: z.string().min(1),
  /** Short label shown on the fallback panel, e.g. "Multi-tenant SaaS". */
  kicker: z.string().optional(),
  disclaimer: z.string().optional(),
  image: z
    .object({
      card: imageSrc,
      hero: imageSrc.optional(),
      alt: z.string().min(1),
      /** Tall screenshots pan from top to bottom on hover. */
      tall: z.boolean().default(false),
    })
    .optional(),
  gallery: z.array(imageSchema).default([]),
  links: z
    .object({
      live: url.optional(),
      code: url.optional(),
      marketplace: url.optional(),
      site: url.optional(),
      studio: url.optional(),
    })
    .default({}),
  caseStudy: z.object({
    problem: z.string().min(1),
    built: z.array(z.string()).min(1),
    role: z.string().min(1),
    stack: z.array(z.string()).min(1),
    results: z.array(z.string()).default([]),
    notes: z.array(z.string()).default([]),
  }),
});

export const serviceSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  icon: iconKey,
});

export const kudosSchema = z.object({
  quote: z.string().min(1),
  name: z.string().min(1),
  org: z.string().min(1),
  /** Only confirmed quotes are rendered. */
  confirmed: z.boolean(),
});

export const contentSchema = z.object({
  site: siteSchema,
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(skillGroupSchema),
  projects: z.array(projectSchema).superRefine((projects, ctx) => {
    const seen = new Set<string>();
    for (const p of projects) {
      if (seen.has(p.slug)) ctx.addIssue({ code: "custom", message: `Duplicate project slug: ${p.slug}` });
      seen.add(p.slug);
    }
  }),
  services: z.array(serviceSchema),
  kudos: z.array(kudosSchema),
});

export const contactInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is a little long."),
  email: z.email("Please enter a valid email address.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "A few more words would help me reply.")
    .max(5000, "Please keep it under 5,000 characters."),
  /** Honeypot: must stay empty. */
  company: z.string().max(0).optional().default(""),
});

export type Site = z.infer<typeof siteSchema>;
export type Stat = z.infer<typeof statSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectType = z.infer<typeof projectTypeSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Kudos = z.infer<typeof kudosSchema>;
export type Content = z.infer<typeof contentSchema>;
export type ContactInput = z.infer<typeof contactInputSchema>;

/** Input types (before defaults are applied) for authoring content files. */
export type ProjectInput = z.input<typeof projectSchema>;
export type ExperienceInput = z.input<typeof experienceSchema>;
export type SiteInput = z.input<typeof siteSchema>;
