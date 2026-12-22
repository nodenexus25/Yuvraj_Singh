import { describe, expect, it } from "vitest";
import { getLocalContent } from "@/lib/content";
import { countByFilter, filterHref, filterProjects, parseFilter, sortProjects } from "@/lib/filters";

const { projects } = getLocalContent();

describe("parseFilter", () => {
  it("accepts known filters and falls back to all", () => {
    expect(parseFilter("client")).toBe("client");
    expect(parseFilter(["security", "client"])).toBe("security");
    expect(parseFilter("nope")).toBe("all");
    expect(parseFilter(undefined)).toBe("all");
    expect(parseFilter(null)).toBe("all");
  });
});

describe("filterProjects", () => {
  it("returns every project, in order, for all", () => {
    const all = filterProjects(projects, "all");
    expect(all).toHaveLength(projects.length);
    expect(all.map((p) => p.order)).toEqual([...all.map((p) => p.order)].sort((a, b) => a - b));
  });

  it("actually filters by type", () => {
    for (const type of ["product", "client", "security"] as const) {
      const list = filterProjects(projects, type);
      expect(list.length).toBeGreaterThan(0);
      expect(list.every((p) => p.type === type)).toBe(true);
    }
  });

  it("counts match the filtered lists", () => {
    const counts = countByFilter(projects);
    expect(counts.all).toBe(projects.length);
    expect(counts.product + counts.client + counts.security).toBe(projects.length);
    expect(counts.client).toBe(filterProjects(projects, "client").length);
  });

  it("does not mutate the input when sorting", () => {
    const before = projects.map((p) => p.slug);
    sortProjects(projects);
    expect(projects.map((p) => p.slug)).toEqual(before);
  });
});

describe("filterHref", () => {
  it("sets and clears the type param while keeping others", () => {
    expect(filterHref("client")).toBe("?type=client");
    expect(filterHref("all", "type=client")).toBe("?");
    expect(filterHref("security", "ref=x&type=client")).toBe("?ref=x&type=security");
  });
});
