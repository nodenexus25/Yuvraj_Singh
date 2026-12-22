import { defineField } from "sanity";

/** "YYYY" or "YYYY-MM", the same rule the site's Zod schema applies. */
export const yearMonthField = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: "string",
    description: "YYYY or YYYY-MM, for example 2024-09",
    validation: (rule) => {
      const r = rule.regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, { name: "YYYY or YYYY-MM" });
      return required ? r.required() : r;
    },
  });

export const orderField = defineField({
  name: "order",
  title: "Order",
  type: "number",
  description: "Lower numbers come first.",
  validation: (rule) => rule.required().integer(),
});

export const stringList = (name: string, title: string, description?: string, text = false) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [{ type: text ? "text" : "string" }],
  });

export const iconField = defineField({
  name: "icon",
  title: "Icon key",
  type: "string",
  description: "A key from lib/icons.tsx, for example react, postgresql or shield. Unknown keys show a dot.",
  validation: (rule) => rule.required(),
});
