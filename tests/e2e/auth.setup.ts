import { test as setup, expect, request, type Page } from "@playwright/test";
import { BASE_URL, EDITOR, EDITOR_STATE, OWNER, OWNER_STATE } from "./env";

async function signIn(page: Page, user: { email: string; password: string }) {
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password", { exact: true }).fill(user.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
}

setup("sign in as owner and editor", async ({ page, browser }) => {
  await signIn(page, OWNER);
  await page.context().storageState({ path: OWNER_STATE });

  const api = await request.newContext({ baseURL: BASE_URL, storageState: OWNER_STATE });
  const res = await api.post("/api/admin/users", {
    data: { ...EDITOR, name: "E2E Editor", role: "EDITOR" },
  });
  // 400 means the editor already exists from an earlier run.
  expect([201, 400]).toContain(res.status());
  await api.dispose();

  const context = await browser.newContext({ baseURL: BASE_URL });
  await signIn(await context.newPage(), EDITOR);
  await context.storageState({ path: EDITOR_STATE });
  await context.close();
});
