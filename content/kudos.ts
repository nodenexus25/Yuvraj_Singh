import type { Kudos } from "@/lib/schemas";

// Quotes stay hidden until `confirmed` is true: the person quoted must approve the wording.
// With no confirmed quotes, the Kudos section and its nav item disappear and numbering closes up.
export const kudos = [
  {
    quote: "Top-notch quality and speed. Would hire again.",
    name: "Sarthak",
    org: "Paschimi Apparels",
    confirmed: false,
  },
  {
    quote: "Great communication and attention to detail.",
    name: "Jayant",
    org: "Passus Cronus",
    confirmed: false,
  },
] satisfies Kudos[];
