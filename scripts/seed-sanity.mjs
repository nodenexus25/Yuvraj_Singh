// Copies the local content files into a NEW Sanity project, so the Studio starts with
// everything the site already shows. Safe to re-run: documents use fixed IDs.
//
// Usage (see README):
//   NEXT_PUBLIC_SANITY_PROJECT_ID=abc123 SANITY_API_WRITE_TOKEN=... pnpm seed:sanity -- --yes
//
// Never point this at the Mangalayan project.
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first.");
  process.exit(1);
}
if (!process.argv.includes("--yes")) {
  console.error(`This writes the site content into project "${projectId}", dataset "${dataset}".`);
  console.error("Check it is the new portfolio project, then re-run with --yes.");
  process.exit(1);
}

const load = async (name) => import(new URL(`../content/${name}.ts`, import.meta.url).href);
const { contentSchema } = await import(new URL("../lib/schemas.ts", import.meta.url).href);
const content = contentSchema.parse({
  site: (await load("site")).site,
  experience: (await load("experience")).experience,
  education: (await load("education")).education,
  skills: (await load("skills")).skills,
  projects: (await load("projects")).projects,
  services: (await load("services")).services,
  kudos: (await load("kudos")).kudos,
});

const key = (i) => `k${i}`;
const slug = (current) => ({ _type: "slug", current });
const withKeys = (items) => items.map((item, i) => ({ _key: key(i), ...item }));

const { portrait, ...about } = content.site.about;
if (portrait) console.warn("Portrait not copied: upload it in the Studio (Site settings → About).");

const docs = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    ...content.site,
    hero: { ...content.site.hero, stats: withKeys(content.site.hero.stats) },
    about,
  },
  ...content.experience.map((e, i) => {
    const { id, end, ...rest } = e;
    return {
      _id: `experience-${id}`,
      _type: "experience",
      order: i + 1,
      slug: slug(id),
      ...rest,
      current: end === null,
      ...(end ? { end } : {}),
    };
  }),
  ...content.education.map(({ id, ...rest }) => ({ _id: `education-${id}`, _type: "education", slug: slug(id), ...rest })),
  ...content.skills.map((g, i) => ({
    _id: `skillGroup-${i + 1}`,
    _type: "skillGroup",
    order: i + 1,
    label: g.label,
    items: withKeys(g.items),
  })),
  ...content.projects.map((p) => ({
    _id: `project-${p.slug}`,
    _type: "project",
    ...p,
    slug: slug(p.slug),
    gallery: p.gallery.map((g, i) => ({ _key: key(i), _type: "image", ...g })),
  })),
  ...content.services.map((s, i) => ({ _id: `service-${i + 1}`, _type: "service", order: i + 1, ...s })),
  ...content.kudos.map((k, i) => ({ _id: `kudos-${i + 1}`, _type: "kudos", ...k })),
];

const client = createClient({ projectId, dataset, token, apiVersion: "2026-12-01", useCdn: false });
const tx = client.transaction();
for (const doc of docs) tx.createOrReplace(doc);
await tx.commit({ visibility: "sync" });
console.log(`Seeded ${docs.length} documents into ${projectId}/${dataset}.`);
