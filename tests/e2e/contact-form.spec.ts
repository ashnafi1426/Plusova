import { test, expect, type Page } from "@playwright/test";
import { BASE_URL } from "./env";
import { uniqueIp } from "./helpers";

test.beforeEach(async ({ page }) => {
  const ip = uniqueIp();
  await page.route("**/api/enquiries", (route) =>
    route.continue({ headers: { ...route.request().headers(), "x-forwarded-for": ip } })
  );
  // The map is an external site; the form must not depend on how fast it loads.
  await page.route(/google\.com\/maps/, (route) => route.abort());
  await page.context().addCookies([
    { name: "kd_cookie_consent", value: "declined", url: BASE_URL },
  ]);
});

async function fillForm(page: Page) {
  await page.getByLabel("Your name *").fill("Dawit Mekonnen");
  await page.getByLabel("Phone or WhatsApp number *").fill("0939 05 22 26");
  await page.getByLabel("How can we help? *").fill("We need reels for our new cafe in Addis.");
}

const submit = (page: Page) => page.getByRole("button", { name: "Send request" }).click();

test("shows field errors for an empty form", async ({ page }) => {
  await page.goto("/contact");
  await submit(page);
  await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
  await expect(page.getByText(/Enter a valid Ethiopian phone number/)).toBeVisible();
  await expect(page.getByText("Message must be at least 10 characters")).toBeVisible();
});

test("sends an enquiry and shows the thank-you panel", async ({ page }) => {
  await page.goto("/contact?service=social-media-management");
  await expect(page.getByLabel("Service", { exact: true })).toContainText("Social Media Management");
  await fillForm(page);
  // Cloudflare's test widget fills the token by itself.
  await expect(page.locator('[name="cf-turnstile-response"]')).not.toHaveValue("", { timeout: 20000 });
  await submit(page);
  await expect(page.getByText("Thanks, we will reply within one working day")).toBeVisible();
});

test("keeps the text when sending fails", async ({ page }) => {
  await page.goto("/contact");
  await fillForm(page);
  await expect(page.locator('[name="cf-turnstile-response"]')).not.toHaveValue("", { timeout: 20000 });
  await page.route("**/api/enquiries", (route) => route.abort());
  await submit(page);
  await expect(page.getByText(/Network error/)).toBeVisible();
  await expect(page.getByLabel("Your name *")).toHaveValue("Dawit Mekonnen");
});
