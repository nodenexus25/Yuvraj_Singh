import { defineField, defineType } from "sanity";
import { stringList } from "./fields";

const inlineLinkHelp = "Inline links use [text](https://url).";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "identity", title: "Identity", default: true },
    { name: "hero", title: "Hero" },
    { name: "about", title: "About" },
    { name: "extras", title: "Terminal, contact and live data" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "shortName", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3, group: "identity", validation: (r) => r.required() }),
    defineField({ name: "location", type: "string", group: "identity", validation: (r) => r.required() }),
    defineField({ name: "timezone", type: "string", group: "identity", initialValue: "Asia/Kolkata" }),
    defineField({ name: "email", type: "string", group: "identity", validation: (r) => r.required().email() }),
    defineField({
      name: "cvPath",
      title: "CV path",
      type: "string",
      group: "identity",
      initialValue: "/cv.pdf",
      description: "Never upload a CV that shows a phone number or street address.",
    }),
    defineField({
      name: "socials",
      type: "object",
      group: "identity",
      fields: [
        defineField({ name: "github", type: "url", validation: (r) => r.required() }),
        defineField({ name: "linkedin", type: "url", validation: (r) => r.required() }),
        defineField({ name: "x", title: "X", type: "url" }),
      ],
    }),
    defineField({
      name: "employer",
      type: "object",
      group: "identity",
      fields: [defineField({ name: "name", type: "string" }), defineField({ name: "url", type: "url" })],
    }),
    defineField({
      name: "studio",
      type: "object",
      group: "identity",
      fields: [
        defineField({ name: "name", type: "string" }),
        defineField({ name: "url", type: "url" }),
        defineField({ name: "linkedin", type: "url" }),
      ],
    }),
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "greeting", type: "string" }),
        defineField({ name: "title", type: "string" }),
        defineField({ name: "subtitle", type: "string" }),
        stringList("intro", "Intro paragraphs", inlineLinkHelp, true),
        defineField({
          name: "stats",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "value", type: "string", description: "Leave empty for live stats." }),
                defineField({ name: "label", type: "string", validation: (r) => r.required() }),
                defineField({
                  name: "source",
                  type: "string",
                  initialValue: "static",
                  options: { list: ["static", "clauduo-installs"], layout: "radio" },
                }),
              ],
              preview: { select: { title: "value", subtitle: "label" } },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: "about",
      type: "object",
      group: "about",
      fields: [
        stringList("paragraphs", "Paragraphs", inlineLinkHelp, true),
        defineField({ name: "skillsIntro", type: "string" }),
        defineField({
          name: "portrait",
          type: "image",
          description: "Optional. Without one, the site shows the monogram panel.",
          fields: [defineField({ name: "alt", type: "string", validation: (r) => r.required() })],
        }),
      ],
    }),
    defineField({
      name: "terminal",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "openTo", type: "string" }),
        defineField({ name: "currentWork", type: "string" }),
        stringList("suggestions", "Suggested questions"),
      ],
    }),
    defineField({
      name: "contact",
      type: "object",
      group: "extras",
      fields: [defineField({ name: "heading", type: "string" }), defineField({ name: "body", type: "text", rows: 3 })],
    }),
    defineField({
      name: "github",
      title: "GitHub panel",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "user", type: "string" }),
        stringList("allowlist", "Repos to show", "Only these repos are ever shown."),
      ],
    }),
    defineField({
      name: "clauduo",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "marketplaceId", type: "string" }),
        defineField({
          name: "minInstallsToShow",
          type: "number",
          initialValue: 50,
          description: "The installs stat stays hidden below this number.",
        }),
      ],
    }),
    defineField({
      name: "showClientResults",
      title: "Show client result figures",
      type: "boolean",
      group: "extras",
      initialValue: true,
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
