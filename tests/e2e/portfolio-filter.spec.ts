import { test, expect } from "@playwright/test";

test("filters by industry, keeps it in the URL, and supports Back", async ({ page }) => {
  await page.goto("/portfolio");
  const cards = page.locator("#main article");
  await expect(cards.first()).toBeVisible();
  const all = await cards.count();

  await page.getByRole("button", { name: "Beauty & Salons" }).click();
  await expect(page).toHaveURL(/industry=BEAUTY/);
  await expect.poll(() => cards.count()).toBeLessThan(all);
  for (const text of await cards.allTextContents()) expect(text).toContain("Beauty & Salons");

  await page.goBack();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(cards).toHaveCount(all);
});

test("shows an empty state that can be cleared", async ({ page }) => {
  await page.goto("/portfolio?service=does-not-exist");
  await expect(page.getByText("No projects match those filters")).toBeVisible();
  await page.locator("#main").getByRole("button", { name: "Clear filters" }).last().click();
  await expect(page.locator("#main article").first()).toBeVisible();
});
