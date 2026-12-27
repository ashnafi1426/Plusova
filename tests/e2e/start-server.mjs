// Prepares the throwaway E2E database, builds the app and starts it.
// Set E2E_SKIP_BUILD=1 to reuse an existing production build.
import { execSync, spawn } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("npx prisma migrate deploy");
run("npx tsx prisma/seed.ts");
if (!process.env.E2E_SKIP_BUILD) run("npx next build");

const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", process.env.E2E_PORT ?? "3100"],
  { stdio: "inherit" }
);
child.on("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill());
