import { test, expect, type Page } from "@playwright/test";
import { OWNER } from "./env";
import { uid } from "./helpers";

async function attempt(page: Page, email: string, password: string) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeEnabled();
}

const alert = (page: Page) => page.locator("form").getByRole("alert");

test("signed-out visitors are sent to login, then back to the page they wanted", async ({ page }) => {
  await page.goto("/admin/projects");
  await expect(page).toHaveURL(/\/admin\/login\?callbackUrl=%2Fadmin%2Fprojects/);
  await page.getByLabel("Email").fill(OWNER.email);
  await page.getByLabel("Password", { exact: true }).fill(OWNER.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin\/projects$/);

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("a wrong password shows a clear error", async ({ page }) => {
  await page.goto("/admin/login");
  await attempt(page, `nobody-${uid()}@e2e.test`, "wrong-password");
  await expect(alert(page)).toContainText("Invalid email or password");
});

test("a blocked account is told to wait", async ({ page }) => {
  const email = `blocked-${uid()}@e2e.test`;
  await page.goto("/admin/login");
  for (let i = 0; i < 6; i += 1) await attempt(page, email, `wrong-${i}`);
  await expect(alert(page)).toContainText("Too many login attempts");
});
