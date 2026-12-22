import { describe, expect, it } from "vitest";
import { getLocalContent } from "@/lib/content";
import { matchIntent, normalize, respond } from "@/lib/terminal";

const content = getLocalContent();
const text = (input: string) =>
  respond(input, content)
    .lines.map((l) => [l.label, l.text].filter(Boolean).join(" "))
    .join("\n");

describe("normalize", () => {
  it("lowercases, strips punctuation and keeps tech names together", () => {
    expect(normalize("  What's your STACK?? ")).toBe("what s your stack");
    expect(normalize("Next.js and Node.js")).toBe("nextjs and node");
    expect(normalize("multi-tenant")).toBe("multi tenant");
  });
});

describe("matchIntent", () => {
  it.each([
    ["can i hire you?", "hire"],
    ["Are you available for freelance work?", "hire"],
    ["tell me about mangalayan", "studio"],
    ["what's your stack?", "stack"],
    ["which tools do you use", "stack"],
    ["what do you build?", "build"],
    ["where have you worked", "experience"],
    ["do you do penetration testing", "security"],
    ["tell me about the school erp", "erp"],
    ["what is clauduo", "clauduo"],
    ["where are you based", "location"],
    ["hello", "greeting"],
    ["can I see your resume", "cv"],
  ])("%s → %s", (input, intent) => {
    expect(matchIntent(input)).toBe(intent);
  });

  it("lets a real question outrank a greeting", () => {
    expect(matchIntent("hi there, can i hire you for a project")).toBe("hire");
  });

  it("returns null instead of guessing", () => {
    expect(matchIntent("purple elephant sandwich")).toBeNull();
    expect(matchIntent("   ")).toBeNull();
  });
});

describe("respond", () => {
  it("handles built-in commands", () => {
    expect(text("help")).toMatch(/contact/);
    expect(respond("clear", content).clear).toBe(true);
    expect(text("whoami")).toContain(content.site.name);
    expect(text("cv")).toContain(content.site.cvPath);
  });

  it("lists projects for the work command", () => {
    expect(text("work")).toContain("School ERP");
  });

  it("gives the email for contact and for unknown input, without inventing an answer", () => {
    expect(text("contact")).toContain(content.site.email);
    const fallback = text("purple elephant sandwich");
    expect(fallback).toContain(content.site.email);
  });

  it("returns nothing for empty input", () => {
    expect(respond("   ", content).lines).toEqual([]);
  });

  it("never mentions a phone number", () => {
    for (const q of ["contact", "can i hire you", "help", "whoami", "about"]) {
      expect(text(q)).not.toMatch(/\+91|\d{10}/);
    }
  });
});
