import { test, expect } from "@playwright/test";

const PAGES = ["/", "/services", "/portfolio", "/about", "/testimonials", "/contact", "/privacy"];

for (const path of PAGES) {
  test(`${path} renders cleanly`, async ({ page, baseURL }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`error: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error" && m.location().url.startsWith(baseURL!)) problems.push(`console: ${m.text()}`);
    });
    page.on("response", (r) => {
      if (r.status() >= 400 && r.url().startsWith(baseURL!)) problems.push(`${r.status()} ${r.url()}`);
    });

    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const title = await page.title();
    expect(title.match(/Key Digital Marketing/g), title).toHaveLength(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^http/);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
}

test("buttons keep readable text on gold and dark backgrounds", async ({ page }) => {
  const color = (name: string) =>
    page.locator("#main").getByRole("link", { name }).first().evaluate((el) => getComputedStyle(el).color);
  await page.goto("/services");
  expect(await color("Get a free quote")).toBe("rgb(17, 17, 17)");
  await page.goto("/portfolio");
  expect(await color("Book a free strategy call")).toBe("rgb(255, 255, 255)");
});

test("every sitemap URL and internal link works", async ({ page, request, baseURL }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!));
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page.locator("a[href]").evaluateAll((els) =>
      els.map((el) => (el as HTMLAnchorElement).href.split("#")[0]!)
    );
    hrefs.filter((h) => h.startsWith(baseURL!)).forEach((h) => urls.add(h));
  }
  const broken: string[] = [];
  await Promise.all(
    [...urls].map(async (u) => {
      const status = (await request.get(u)).status();
      if (status !== 200) broken.push(`${status} ${u}`);
    })
  );
  expect(broken).toEqual([]);
});

test("unknown pages return a branded 404", async ({ page }) => {
  for (const path of ["/nope", "/portfolio/nope", "/services/nope"]) {
    expect((await page.goto(path))?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  }
});

test("mobile menu opens, traps Escape and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const menu = page.getByRole("dialog", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toHaveCount(0);
});

test("the home quick quote opens the contact form with the service chosen", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("What do you need?").selectOption({ label: "On-Location Filming" });
  await page.getByRole("button", { name: "Start now" }).click();
  await expect(page).toHaveURL(/\/contact\?service=on-location-filming$/);
  await expect(page.locator("#enquiry-service")).toContainText("On-Location Filming");
});

test("work videos open in the player and link to the case study", async ({ page }) => {
  for (const path of ["/", "/portfolio"]) {
    await page.goto(path);
    await page.locator("#main article").getByRole("button", { name: /^Play / }).first().click();
    const player = page.getByRole("dialog");
    await expect(player.locator("video")).toHaveAttribute("src", /\.mp4/);
    await expect(player.getByRole("link", { name: "Read full case study" })).toHaveAttribute("href", /^\/portfolio\/./);
    await page.keyboard.press("Escape");
    await expect(player).toHaveCount(0);
  }
});

test("every page fits small phones, tablets and laptops", async ({ page, isMobile }) => {
  test.skip(isMobile, "sizes are set explicitly");
  test.setTimeout(120_000);
  for (const [width, height] of [[320, 640], [768, 1024], [1024, 768]] as const) {
    await page.setViewportSize({ width, height });
    for (const path of [...PAGES, "/services/on-location-filming", "/portfolio/bini-hair-and-makeup"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  const select = await page.getByLabel("What do you need?").boundingBox();
  expect(select!.height).toBeGreaterThanOrEqual(44);
});
