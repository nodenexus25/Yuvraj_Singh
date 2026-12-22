import { expect, test } from "@playwright/test";

const EMAIL = "yuvrajsinghrawal004@gmail.com";

test.describe("home page", () => {
  test("renders every section with no old-site bugs", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Yuvraj Singh Rawal/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Yuvraj Singh Rawal");
    for (const id of ["about", "experience", "education", "work", "services", "open-source", "contact"]) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    const html = await page.content();
    expect(html).not.toContain("example.com");
    expect(html).not.toContain("Sngh");
    expect(html).not.toContain("The Journal Posh</h3><p>Website for a cloud");
    expect(html).not.toMatch(/(?:\+91[\s-]?)?\b[6-9]\d{9}\b/);
  });

  test("every image loads", async ({ page, request }) => {
    await page.goto("/");
    const srcs = await page.$$eval("img", (imgs) => imgs.map((i) => i.currentSrc || i.src).filter(Boolean));
    expect(srcs.length).toBeGreaterThan(5);
    for (const src of new Set(srcs)) {
      const res = await request.get(src);
      expect(res.status(), src).toBe(200);
    }
    for (const file of ["/work/school-erp.webp", "/work/clauduo-hero.webp"]) {
      expect((await request.get(file)).status(), file).toBe(200);
    }
  });

  test("external links open safely", async ({ page }) => {
    await page.goto("/");
    const unsafe = await page.$$eval('a[target="_blank"]', (links) =>
      links.filter((a) => !(a.getAttribute("rel") ?? "").includes("noopener")).map((a) => a.getAttribute("href")),
    );
    expect(unsafe).toEqual([]);
  });

  test("contact falls back to email when the form is off", async ({ page }) => {
    await page.goto("/#contact");
    await expect(page.locator(`#contact a[href="mailto:${EMAIL}"]`).first()).toBeVisible();
  });

  test("CV link points to the PDF", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('a[href="/cv.pdf"]').first()).toBeVisible();
    const res = await request.get("/cv.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  });

  test("theme toggle switches between light and dark", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: /Switch to (light|dark) theme/ });
    const before = (await html.getAttribute("class")) ?? "";
    await toggle.click();
    await expect(html).not.toHaveClass(before.includes("dark") ? /dark/ : /^$/);
    const after = (await html.getAttribute("class")) ?? "";
    expect(after.includes("dark")).not.toBe(before.includes("dark"));
  });
});

test.describe("navigation", () => {
  test("desktop nav links jump to sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav only");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: /Work/ }).click();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("section#work")).toBeInViewport();
  });

  test("mobile menu opens, navigates and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    await dialog.getByRole("link", { name: /Contact/ }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });
});

test.describe("work filters", () => {
  const cards = (page: import("@playwright/test").Page) => page.locator("section#work li[data-slug]:visible");

  test("filters change the grid and the URL", async ({ page }) => {
    await page.goto("/");
    const all = await cards(page).count();
    expect(all).toBeGreaterThan(10);

    const filters = page.getByRole("group", { name: "Filter projects" });
    await filters.getByRole("link", { name: /Security and AI/ }).click();
    await expect(page).toHaveURL(/\?type=security/);
    await expect(cards(page)).toHaveCount(2);
    await expect(filters.getByRole("link", { name: /Security and AI/ })).toHaveAttribute("aria-current", "true");

    await filters.getByRole("link", { name: /^All/ }).click();
    await expect(page).not.toHaveURL(/type=/);
    await expect(cards(page)).toHaveCount(all);
  });

  test("a shared filter URL loads filtered", async ({ page }) => {
    await page.goto("/?type=client#work");
    const filters = page.getByRole("group", { name: "Filter projects" });
    await expect(filters.getByRole("link", { name: /Client Work/ })).toHaveAttribute("aria-current", "true");
    const count = await cards(page).count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(17);
  });
});

test.describe("terminal", () => {
  test("answers commands and questions", async ({ page }) => {
    await page.goto("/#experience");
    const input = page.getByLabel("Ask a question or type a command");
    const log = page.getByRole("log");

    await input.fill("contact");
    await input.press("Enter");
    await expect(log).toContainText(EMAIL);

    await input.fill("what's your stack?");
    await input.press("Enter");
    await expect(log).toContainText(/TypeScript|React/);

    await input.fill("clear");
    await input.press("Enter");
    await expect(log).not.toContainText(EMAIL);
  });

  test("suggestion chips run a question", async ({ page }) => {
    await page.goto("/#experience");
    await page.getByRole("button", { name: "can i hire you?" }).click();
    await expect(page.getByRole("log")).toContainText(EMAIL);
  });
});

test.describe("case studies", () => {
  test("a card opens its case study and links to the next one", async ({ page }) => {
    await page.goto("/");
    await page.locator("section#work").getByRole("link", { name: "School ERP", exact: true }).click();
    await expect(page).toHaveURL(/\/work\/school-erp$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("School ERP");
    await page.getByRole("link", { name: /Next project/ }).click();
    await expect(page).toHaveURL(/\/work\/clauduo$/);
    await expect(page.getByText("Unofficial. Not affiliated with Anthropic.").first()).toBeVisible();
  });

  test("an unknown project is a 404", async ({ page }) => {
    const res = await page.goto(`/work/not-a-project-${Date.now()}`);
    expect(res?.status()).toBe(404);
  });
});

test("unknown pages show the terminal 404", async ({ page }) => {
  const res = await page.goto("/missing-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("no such file or directory")).toBeVisible();
  await page.getByRole("link", { name: "cd ~" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-powered-by"]).toBeUndefined();
});

test.describe("Sanity, switched off", () => {
  test("the studio shows a notice and is not indexed", async ({ page }) => {
    await page.goto("/studio");
    await expect(page.getByText("The content studio is switched off.")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("the revalidate webhook refuses requests without a secret", async ({ request }) => {
    const res = await request.post("/api/revalidate", { data: {} });
    expect([401, 501]).toContain(res.status());
  });
});
