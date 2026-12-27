import fs from "fs";
import path from "path";

/**
 * E2E runs always use their own database so they can never touch real content.
 * Set E2E_DATABASE_URL to override; otherwise "_e2e" is appended to the local
 * database name found in .env.
 */
function resolveDatabaseUrl(): string {
  if (process.env.E2E_DATABASE_URL) return process.env.E2E_DATABASE_URL;

  const envFile = path.resolve(__dirname, "../../.env");
  const raw = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
  const match = raw.match(/^DATABASE_URL="?([^"\r\n]+)"?/m);
  if (!match?.[1]) {
    throw new Error("Set E2E_DATABASE_URL or DATABASE_URL in .env to run the E2E tests.");
  }

  const url = new URL(match[1]);
  if (!["localhost", "127.0.0.1"].includes(url.hostname)) {
    throw new Error("DATABASE_URL is not local. Set E2E_DATABASE_URL to a throwaway database.");
  }
  url.pathname = `${url.pathname}_e2e`;
  return url.toString();
}

export const PORT = Number(process.env.E2E_PORT ?? 3100);
export const BASE_URL = `http://localhost:${PORT}`;

export const OWNER = { email: "owner@e2e.test", password: "E2e-Owner-Pass-1" };
export const EDITOR = { email: "editor@e2e.test", password: "E2e-Editor-Pass-1" };

export const OWNER_STATE = path.resolve(__dirname, ".auth/owner.json");
export const EDITOR_STATE = path.resolve(__dirname, ".auth/editor.json");

export function serverEnv(): Record<string, string> {
  const databaseUrl = resolveDatabaseUrl();
  return {
    NEXT_DIST_DIR: ".next-e2e",
    DATABASE_URL: databaseUrl,
    DIRECT_URL: databaseUrl,
    AUTH_URL: BASE_URL,
    NEXT_PUBLIC_SITE_URL: BASE_URL,
    SEED_OWNER_EMAIL: OWNER.email,
    SEED_OWNER_PASSWORD: OWNER.password,
    // Never send real email or Telegram messages, or use a shared rate limiter.
    RESEND_API_KEY: "re_dev_placeholder",
    TELEGRAM_BOT_TOKEN: "dev_placeholder",
    UPSTASH_REDIS_REST_TOKEN: "dev_placeholder",
    // Cloudflare's official always-pass test keys.
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
    TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
    // Keep uploads on local disk.
    CLOUDINARY_CLOUD_NAME: "demo",
    CLOUDINARY_API_SECRET: "dev_placeholder",
  };
}
