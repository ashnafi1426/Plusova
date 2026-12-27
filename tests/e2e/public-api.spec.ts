import { test, expect } from "@playwright/test";
import { enquiry, uniqueIp } from "./helpers";

test("health check reports the database", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ status: "ok", db: true });
});

const GUARDED: Array<[string, string]> = [
  ...["projects", "services", "testimonials", "team", "enquiries", "settings", "users"].map(
    (r): [string, string] => ["GET", `/api/admin/${r}`]
  ),
  ["GET", "/api/admin/enquiries/export"],
  ["POST", "/api/admin/projects"],
  ["DELETE", "/api/admin/projects/x"],
  ["DELETE", "/api/admin/enquiries/x"],
  ["PATCH", "/api/admin/users/x"],
  ["POST", "/api/upload/sign"],
  ["POST", "/api/upload/local"],
];
for (const [method, url] of GUARDED) {
  test(`signed out: ${method} ${url} returns 401`, async ({ request }) => {
    const res = await request.fetch(url, { method, data: {} });
    expect(res.status()).toBe(401);
    expect((await res.json()).success).toBe(false);
  });
}

test("security headers are present and /admin is not indexable", async ({ request }) => {
  for (const url of ["/", "/portfolio", "/api/health", "/admin/login"]) {
    const headers = (await request.get(url)).headers();
    expect(headers["content-security-policy"], url).toContain("default-src 'self'");
    expect(headers["x-frame-options"], url).toBe("DENY");
    expect(headers["x-content-type-options"], url).toBe("nosniff");
  }
  expect((await request.get("/admin/login")).headers()["x-robots-tag"]).toContain("noindex");
});

test.describe("POST /api/enquiries", () => {
  const send = (request: import("@playwright/test").APIRequestContext, data: unknown, ip = uniqueIp()) =>
    request.post("/api/enquiries", { data, headers: { "x-forwarded-for": ip } });

  test("saves a valid enquiry", async ({ request }) => {
    const res = await send(request, enquiry());
    expect(res.status()).toBe(201);
    expect((await res.json()).data.id).toBeTruthy();
  });

  for (const [label, override, field] of [
    ["invalid phone", { phone: "12345" }, "phone"],
    ["filled honeypot", { website: "http://spam" }, "website"],
    ["short message", { message: "hi" }, "message"],
    ["missing token", { turnstileToken: "" }, "turnstileToken"],
  ] as const) {
    test(`rejects ${label}`, async ({ request }) => {
      const res = await send(request, enquiry(override));
      expect(res.status()).toBe(400);
      expect((await res.json()).error.fieldErrors).toHaveProperty(field);
    });
  }

  test("rejects malformed JSON", async ({ request }) => {
    const res = await request.post("/api/enquiries", {
      data: "{nope",
      headers: { "x-forwarded-for": uniqueIp(), "content-type": "application/json" },
    });
    expect(res.status()).toBe(400);
  });

  test("keeps the lead when the chosen service no longer exists", async ({ request }) => {
    const res = await send(request, enquiry({ serviceId: "deleted-service-id" }));
    expect(res.status()).toBe(201);
  });

  test("rate limits the sixth enquiry in an hour", async ({ request }) => {
    const ip = uniqueIp();
    for (let i = 0; i < 5; i += 1) {
      expect((await send(request, enquiry({ phone: "1" }), ip)).status()).toBe(400);
    }
    const res = await send(request, enquiry(), ip);
    expect(res.status()).toBe(429);
    expect(Number(res.headers()["retry-after"])).toBeGreaterThan(0);
  });
});

test("GET /api/projects filters, pages and validates", async ({ request }) => {
  const beauty = (await (await request.get("/api/projects?industry=BEAUTY")).json()).data.projects;
  expect(beauty.length).toBeGreaterThan(0);
  expect(beauty.every((p: { industry: string }) => p.industry === "BEAUTY")).toBe(true);

  const first = (await (await request.get("/api/projects?limit=2")).json()).data;
  const second = (await (await request.get(`/api/projects?limit=2&cursor=${first.nextCursor}`)).json()).data;
  const ids = [...first.projects, ...second.projects].map((p: { id: string }) => p.id);
  expect(new Set(ids).size).toBe(4);

  expect((await request.get("/api/projects?industry=NOPE")).status()).toBe(400);
});
