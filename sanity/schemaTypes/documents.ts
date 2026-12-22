import { defineField, defineType } from "sanity";
import { iconField, orderField, stringList, yearMonthField } from "./fields";

const slugField = (source: string) =>
  defineField({ name: "slug", type: "slug", options: { source, maxLength: 80 }, validation: (r) => r.required() });

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    orderField,
    defineField({ name: "role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "company", type: "string", validation: (r) => r.required() }),
    slugField("company"),
    defineField({ name: "companyUrl", type: "url" }),
    defineField({ name: "location", type: "string" }),
    yearMonthField("start", "Start"),
    defineField({ name: "current", title: "Current role", type: "boolean", initialValue: false }),
    { ...yearMonthField("end", "End"), hidden: ({ parent }: { parent?: { current?: boolean } }) => Boolean(parent?.current) },
    defineField({ name: "summary", type: "text", rows: 2 }),
    stringList("bullets", "Bullets", undefined, true),
    defineField({
      name: "kind",
      type: "string",
      initialValue: "role",
      options: { list: [{ title: "Role", value: "role" }, { title: "Earlier (one line)", value: "earlier" }], layout: "radio" },
    }),
    stringList("tags", "Tags"),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "role", subtitle: "company" } },
});

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({ name: "degree", type: "string", validation: (r) => r.required() }),
    defineField({ name: "school", type: "string", validation: (r) => r.required() }),
    slugField("school"),
    defineField({ name: "location", type: "string" }),
    yearMonthField("start", "Start", true),
    yearMonthField("end", "End", true),
    stringList("details", "Details", undefined, true),
  ],
  preview: { select: { title: "degree", subtitle: "school" } },
});

export const skillGroup = defineType({
  name: "skillGroup",
  title: "Skill group",
  type: "document",
  fields: [
    orderField,
    defineField({ name: "label", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "items",
      type: "array",
      validation: (r) => r.min(1),
      of: [
        {
          type: "object",
          fields: [defineField({ name: "name", type: "string", validation: (r) => r.required() }), iconField],
          preview: { select: { title: "name", subtitle: "icon" } },
        },
      ],
    }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "label" } },
});

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "card", title: "Card", default: true },
    { name: "media", title: "Images" },
    { name: "case", title: "Case study" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "card", validation: (r) => r.required() }),
    slugField("title"),
    defineField({
      name: "type",
      type: "string",
      group: "card",
      validation: (r) => r.required(),
      options: {
        list: [
          { title: "Product", value: "product" },
          { title: "Client work", value: "client" },
          { title: "Security and AI", value: "security" },
        ],
        layout: "radio",
      },
    }),
    defineField({ name: "featured", type: "boolean", group: "card", initialValue: false }),
    { ...orderField, group: "card" },
    defineField({ name: "summary", type: "text", rows: 3, group: "card", validation: (r) => r.required() }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }], group: "card", validation: (r) => r.min(1) }),
    defineField({ name: "footer", type: "string", group: "card", description: "Short label at the bottom of the card." }),
    defineField({ name: "kicker", type: "string", group: "card", description: "Shown on the typeset panel when there is no image." }),
    defineField({ name: "disclaimer", type: "string", group: "card" }),
    defineField({
      name: "cardImage",
      title: "Card image",
      type: "image",
      group: "media",
      description: "A real screenshot only. Leave empty to use the typeset panel.",
    }),
    defineField({ name: "heroImage", title: "Case study image", type: "image", group: "media" }),
    defineField({
      name: "image",
      title: "Image settings",
      type: "object",
      group: "media",
      fields: [
        defineField({ name: "card", type: "string", description: "Path under /public, used when no card image is uploaded." }),
        defineField({ name: "hero", type: "string" }),
        defineField({ name: "alt", type: "string" }),
        defineField({ name: "tall", type: "boolean", description: "Tall screenshots pan on hover.", initialValue: false }),
      ],
    }),
    defineField({
      name: "gallery",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          fields: [
            defineField({ name: "alt", type: "string", validation: (r) => r.required() }),
            defineField({ name: "caption", type: "string" }),
            defineField({ name: "src", type: "string", description: "Path under /public when no file is uploaded." }),
          ],
        },
      ],
    }),
    defineField({
      name: "links",
      type: "object",
      group: "card",
      fields: ["live", "code", "marketplace", "site", "studio"].map((name) => defineField({ name, type: "url" })),
    }),
    defineField({
      name: "caseStudy",
      type: "object",
      group: "case",
      fields: [
        defineField({ name: "problem", type: "text", rows: 4, validation: (r) => r.required() }),
        stringList("built", "What I built", undefined, true),
        defineField({ name: "role", type: "string" }),
        stringList("stack", "Stack"),
        stringList("results", "Results", "Only figures you can back up.", true),
        stringList("notes", "Notes", undefined, true),
      ],
    }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "type", media: "cardImage" } },
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    orderField,
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", type: "text", rows: 3, validation: (r) => r.required() }),
    iconField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

export const kudos = defineType({
  name: "kudos",
  title: "Kudos",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "org", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "confirmed",
      type: "boolean",
      initialValue: false,
      description: "Only turn on once the person has approved this exact wording.",
    }),
  ],
  preview: { select: { title: "name", subtitle: "org" } },
});
