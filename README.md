# Key Digital Marketing

Production-ready portfolio and lead-generation website for **Key Digital Marketing**, a digital marketing agency in Ethiopia.

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript strict mode, React 19)
- **Styling & UI:** Tailwind CSS 4, shadcn/ui, lucide-react, Framer Motion
- **Database:** PostgreSQL with Prisma ORM
- **Auth:** Auth.js (`next-auth` v5) with email/password, bcrypt, role-based access
- **Validation & Forms:** Zod, React Hook Form
- **Media:** Cloudinary (9:16 vertical videos & images)
- **Notifications & Security:** Resend, Telegram Bot API, Cloudflare Turnstile, Upstash Redis
- **Testing & Tooling:** Vitest, Testing Library, Playwright, ESLint, Prettier, Husky, pnpm

## Getting Started Locally

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your local values (including `DATABASE_URL` and `DIRECT_URL` pointing to the Docker Postgres container):

   ```bash
   cp .env.example .env
   ```

   Example local database URLs for `docker-compose.yml`:

   ```env
   DATABASE_URL="postgresql://postgres:postgres_dev_password@localhost:5432/key_digital?schema=public"
   DIRECT_URL="postgresql://postgres:postgres_dev_password@localhost:5432/key_digital?schema=public"
   ```

3. **Start PostgreSQL with Docker:**

   ```bash
   docker compose up -d
   ```

4. **Run database migrations:**

   ```bash
   pnpm prisma migrate dev
   ```

5. **Seed the database:**

   ```bash
   pnpm db:seed
   ```

6. **Start the development server:**

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Useful Scripts

- `pnpm dev` — Start Next.js development server
- `pnpm build` — Build for production
- `pnpm lint` — Run ESLint
- `pnpm typecheck` — Run TypeScript compiler check
- `pnpm test` — Run unit tests with Vitest
- `pnpm test:e2e` — Run Playwright end-to-end tests. They build the app and run it on port 3100 against a separate `<database>_e2e` database, so real content is never touched. Options: `E2E_SKIP_BUILD=1` reuses the last build made for the tests, `PW_CHANNEL=chrome` uses your installed Chrome.
