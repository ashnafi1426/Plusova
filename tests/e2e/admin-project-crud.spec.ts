import { test, expect } from "@playwright/test";
import { OWNER_STATE } from "./env";
import { enquiry, uid, uniqueIp } from "./helpers";

test.use({ storageState: OWNER_STATE });

test("create, publish, edit and delete a project", async ({ page }) => {
  const title = `UI Project ${uid()}`;
  await page.goto("/admin/projects/new");
  await page.getByLabel("Title *").fill(title);
  await page.getByLabel("Client name *").fill("UI Client");
  await page.getByLabel("Summary *").fill("short");
  await page.getByLabel("Problem *").fill("Low weekday foot traffic.");
  await page.getByLabel("What we did *").fill("Shot six vertical reels.");
  await page.getByPlaceholder(/Metric label/).fill("Views");
  await page.getByPlaceholder(/Value/).fill("10K+");

  // The reason for a rejected save must be visible.
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page.getByText(/Summary must be at least 10 characters/)).toBeVisible();
  await page.getByLabel("Summary *").fill("Short-form coffee reels and launch ads.");

  // Publishing is blocked until the client has given permission.
  await page.getByText("Published (visible on /portfolio)").click();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page.getByText("Client permission required").first()).toBeVisible();

  await page.getByText("Client gave written permission", { exact: true }).first().click();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/\/admin\/projects$/);
  const row = page.getByRole("row", { name: new RegExp(title) });
  await expect(row).toContainText("Live");

  await row.getByRole("link", { name: "Edit" }).click();
  await page.getByLabel("Title *").fill(`${title} v2`);
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page).toHaveURL(/\/admin\/projects$/);

  const edited = page.getByRole("row", { name: new RegExp(`${title} v2`) });
  await edited.getByRole("link", { name: "Edit" }).click();
  await page.getByRole("button", { name: "Delete project" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/projects$/);
  await expect(edited).toHaveCount(0);
});

for (const path of [
  "", "/projects", "/projects/new", "/services", "/services/new", "/testimonials",
  "/testimonials/new", "/team", "/team/new", "/enquiries", "/enquiries?status=BOGUS",
  "/settings", "/users",
]) {
  test(`/admin${path} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    expect((await page.goto(`/admin${path}`))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Something went wrong")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("enquiries can be paged, opened, updated and deleted", async ({ page, request }) => {
  const tag = `Pager${uid()}`;
  await Promise.all(
    Array.from({ length: 21 }, (_, i) =>
      request.post("/api/enquiries", {
        data: enquiry({ name: `${tag} ${i}` }),
        headers: { "x-forwarded-for": uniqueIp() },
      })
    )
  );
  await page.goto(`/admin/enquiries?search=${tag}`);
  await expect(page.getByRole("link", { name: "Manage" })).toHaveCount(20);
  await page.getByRole("link", { name: "Next" }).click();
  await expect(page.getByRole("link", { name: "Manage" })).toHaveCount(1);

  await page.getByRole("link", { name: "Manage" }).click();
  await expect(page.getByRole("link", { name: "+251911223344" })).toHaveAttribute("href", "tel:+251911223344");
  await page.getByLabel("Internal notes").fill("Called at 2 PM");
  await page.getByRole("button", { name: "Save enquiry" }).click();
  await expect(page.getByText("Enquiry updated")).toBeVisible();

  await page.getByRole("button", { name: "Delete enquiry" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/enquiries$/);
});

test("proof numbers, opening hours and service FAQs can be edited", async ({ page }) => {
  const label = page.getByLabel("Proof number 1 label");
  await page.goto("/admin/settings");
  await expect(page.getByLabel("Opening days 1")).toBeVisible();
  const original = await label.inputValue();
  const saved = page.getByText("Site settings updated");
  await label.fill("Brands E2E");
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(saved).toBeVisible();
  await page.goto("/");
  await expect(page.getByText("Brands E2E")).toBeVisible();
  await page.goto("/admin/settings");
  await label.fill(original);
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(saved).toBeVisible();

  const answer = `Answer ${uid()}`;
  await page.goto("/admin/services");
  await page.getByRole("link", { name: "Edit" }).first().click();
  await page.getByLabel("Answer 1", { exact: true }).fill(answer);
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page).toHaveURL(/\/admin\/services$/);
  await page.getByRole("link", { name: "Edit" }).first().click();
  await expect(page.getByLabel("Answer 1", { exact: true })).toHaveValue(answer);
});

test("admin lists keep their actions visible on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ["/admin/projects", "/admin/services", "/admin/testimonials", "/admin/team"]) {
    await page.goto(path);
    const box = await page.getByRole("link", { name: "Edit" }).first().boundingBox();
    expect(box, path).not.toBeNull();
    expect(box!.x + box!.width, path).toBeLessThanOrEqual(360);
  }
});
