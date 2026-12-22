import { describe, expect, it } from "vitest";
import { parseRepo } from "@/lib/github";
import { parseMarketplaceResponse, visibleInstalls } from "@/lib/marketplace";
import { parseInline, stripInline } from "@/components/ui/inline-text";
import { formatPeriod } from "@/lib/format";

describe("parseMarketplaceResponse", () => {
  const sample = {
    results: [
      {
        extensions: [
          {
            displayName: "Clauduo",
            versions: [{ version: "1.0.1" }],
            statistics: [
              { statisticName: "install", value: 72.4 },
              { statisticName: "downloadCount", value: 140 },
            ],
          },
        ],
      },
    ],
  };

  it("reads version and installs", () => {
    expect(parseMarketplaceResponse(sample)).toEqual({ version: "1.0.1", installs: 72 });
  });

  it("returns null for unexpected shapes", () => {
    expect(parseMarketplaceResponse(null)).toBeNull();
    expect(parseMarketplaceResponse({ results: [] })).toBeNull();
    expect(parseMarketplaceResponse({ results: [{ extensions: [] }] })).toBeNull();
    expect(parseMarketplaceResponse("<html>")).toBeNull();
  });

  it("hides installs below the minimum or when unknown", () => {
    expect(visibleInstalls({ version: "1", installs: 1 }, 50)).toBeNull();
    expect(visibleInstalls(null, 50)).toBeNull();
    expect(visibleInstalls({ version: "1", installs: 50 }, 50)).toBe(50);
  });
});

describe("parseRepo", () => {
  const repo = {
    name: "clauduo",
    full_name: "nodenexus25/clauduo",
    html_url: "https://github.com/nodenexus25/clauduo",
    description: "VS Code extension",
    stargazers_count: 3,
    forks_count: 1,
    language: "TypeScript",
    pushed_at: "2026-12-01T00:00:00Z",
  };

  it("maps the fields it needs", () => {
    expect(parseRepo(repo)).toMatchObject({ name: "clauduo", stars: 3, forks: 1, language: "TypeScript" });
  });

  it("returns null for bad data", () => {
    expect(parseRepo({ message: "Not Found" })).toBeNull();
    expect(parseRepo({ ...repo, html_url: "not a url" })).toBeNull();
  });
});

describe("parseInline", () => {
  it("splits text and links", () => {
    expect(parseInline("I work at [Sanjivani Edge](https://example.org) now.")).toEqual([
      { text: "I work at " },
      { text: "Sanjivani Edge", href: "https://example.org" },
      { text: " now." },
    ]);
  });

  it("leaves plain text alone and strips links to text", () => {
    expect(parseInline("plain")).toEqual([{ text: "plain" }]);
    expect(stripInline("see [the site](https://a.b) here")).toBe("see the site here");
  });
});

describe("formatPeriod", () => {
  it("formats month ranges and open-ended roles", () => {
    expect(formatPeriod("2024-09", "2024-12")).toBe("Sep 2024 – Dec 2024");
    expect(formatPeriod("2026-02", null)).toBe("Feb 2026 – Present");
  });
});
