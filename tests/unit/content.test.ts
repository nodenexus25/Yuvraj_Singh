import { describe, expect, it } from "vitest";
import { confirmedKudos, getLocalContent, getSections } from "@/lib/content";
import { contentSchema, statSchema } from "@/lib/schemas";

const content = getLocalContent();

describe("local content", () => {
  it("passes the content schema", () => {
    expect(() => contentSchema.parse(content)).not.toThrow();
  });

  it("has unique project slugs", () => {
    const slugs = content.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("rejects duplicate project slugs", () => {
    const dup = { ...content, projects: [...content.projects, content.projects[0]] };
    expect(contentSchema.safeParse(dup).success).toBe(false);
  });

  it("never publishes a phone number or a placeholder email", () => {
    const json = JSON.stringify(content);
    expect(json).not.toMatch(/\+91|\b[6-9]\d{9}\b/);
    expect(json).not.toContain("example.com");
    expect(json).not.toMatch(/lorem ipsum/i);
    expect(json).not.toContain("Sngh");
  });

  it("labels Clauduo as unofficial", () => {
    const clauduo = content.projects.find((p) => p.slug === "clauduo");
    expect(JSON.stringify(clauduo)).toContain("Unofficial. Not affiliated with Anthropic.");
  });

  it("does not repeat AuthCorp's accuracy claim", () => {
    const authcorp = content.projects.find((p) => p.slug === "authcorp");
    expect(JSON.stringify(authcorp)).not.toMatch(/98\.5|accuracy/i);
  });

  it("titles the KAVYA card correctly", () => {
    const kavya = content.projects.find((p) => p.slug === "kavya-international");
    expect(kavya?.title).toBe("KAVYA International");
  });
});

describe("statSchema", () => {
  it("requires a value for static stats", () => {
    expect(statSchema.safeParse({ value: "", label: "clients" }).success).toBe(false);
    expect(statSchema.safeParse({ value: "20+", label: "clients" }).success).toBe(true);
  });

  it("allows an empty value for live stats", () => {
    expect(statSchema.safeParse({ value: "", label: "installs", source: "clauduo-installs" }).success).toBe(true);
  });
});

describe("sections", () => {
  it("drops Kudos and renumbers while no quote is confirmed", () => {
    const sections = getSections(content);
    if (confirmedKudos(content).length === 0) {
      expect(sections.some((s) => s.id === "kudos")).toBe(false);
    }
    sections.forEach((s, i) => expect(s.number).toBe(String(i + 1).padStart(2, "0")));
  });

  it("shows Kudos once a quote is confirmed", () => {
    const withKudos = {
      ...content,
      kudos: [{ quote: "Great work on the build.", name: "A Person", org: "An Org", confirmed: true }],
    };
    expect(getSections(withKudos).some((s) => s.id === "kudos")).toBe(true);
  });
});
