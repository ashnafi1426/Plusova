import { defineConfig, devices } from "@playwright/test";
import { BASE_URL, PORT, serverEnv } from "./tests/e2e/env";

// Set PW_CHANNEL=chrome to use an installed Chrome instead of Playwright's Chromium.
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    channel,
  },
  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/ },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], channel },
      dependencies: ["setup"],
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"], channel },
      testMatch: /(contact-form|portfolio-filter|public-pages)\.spec\.ts/,
      dependencies: ["setup"],
    },
  ],
  webServer: {
    command: "node tests/e2e/start-server.mjs",
    url: `${BASE_URL}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 10 * 60 * 1000,
    env: { ...serverEnv(), E2E_PORT: String(PORT) },
  },
});
