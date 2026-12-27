import fs from "fs";
import path from "path";
import { test, expect, request as pwRequest } from "@playwright/test";
import { BASE_URL, EDITOR_STATE, OWNER_STATE } from "./env";
import { enquiry, project, uid, uniqueIp } from "./helpers";

test.use({ storageState: OWNER_STATE });

const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
);

test("a project is public only while published with permission, everywhere, immediately", async ({
  request,
}) => {
  const blocked = await request.post("/api/admin/projects", {
    data: project({ isPublished: true, clientPermission: false }),
  });
  expect(blocked.status()).toBe(400);

  const created = (
    await (await request.post("/api/admin/projects", { data: project() })).json()
  ).data;
  const page = `/portfolio/${created.slug}`;
  const visibleIn = async () => ({
    api: (await (await request.get("/api/projects?industry=FOOD&limit=50")).text()).includes(created.id),
    sitemap: (await (await request.get("/sitemap.xml")).text()).includes(page),
    page: (await request.get(page)).status() === 200,
  });
  const nowhere = { api: false, sitemap: false, page: false };
  const everywhere = { api: true, sitemap: true, page: true };

  expect(await visibleIn()).toEqual(nowhere);

  expect(
    (await request.patch(`/api/admin/projects/${created.id}`, { data: { isPublished: true } })).status()
  ).toBe(400);

  await request.patch(`/api/admin/projects/${created.id}`, {
    data: { isPublished: true, clientPermission: true },
  });
  await expect.poll(visibleIn, { timeout: 8000 }).toEqual(everywhere);

  await request.patch(`/api/admin/projects/${created.id}`, { data: { isPublished: false } });
  await expect.poll(visibleIn, { timeout: 8000 }).toEqual(nowhere);

  expect((await request.delete(`/api/admin/projects/${created.id}`)).status()).toBe(200);
  expect((await request.get(`/api/admin/projects/${created.id}`)).status()).toBe(404);
});

test("a featured project reaches Home even with a high sort order", async ({ request }) => {
  const clientName = `Featured ${uid()}`;
  const created = (
    await (
      await request.post("/api/admin/projects", {
        data: project({
          clientName,
          isPublished: true,
          clientPermission: true,
          isFeatured: true,
          sortOrder: 0,
        }),
      })
    ).json()
  ).data;
  await request.patch(`/api/admin/projects/${created.id}`, { data: { sortOrder: 500 } });
  // Only featured projects may fill Home when there are enough of them.
  await expect
    .poll(async () => {
      const featured = (await (await request.get("/api/projects?featured=true&limit=6")).json()).data
        .projects as Array<{ clientName: string }>;
      const home = await (await request.get("/")).text();
      return featured.every((p) => home.includes(p.clientName.replace(/&/g, "&amp;")));
    }, { timeout: 8000 })
    .toBe(true);
  await request.delete(`/api/admin/projects/${created.id}`);
});

test("services: create, show publicly, rename slug, delete", async ({ request }) => {
  const name = `E2E Service ${uid()}`;
  const res = await request.post("/api/admin/services", {
    data: {
      name,
      shortDescription: "Automated customer retention flows.",
      description: "Full email campaign strategy and execution for local brands.",
      includedItems: ["Monthly newsletter"],
      audience: "E-commerce brands.",
      iconName: "Mail",
      sortOrder: 99,
      isPublished: true,
    },
  });
  expect(res.status()).toBe(201);
  const svc = (await res.json()).data;
  await expect
    .poll(async () => ({
      page: (await request.get(`/services/${svc.slug}`)).status(),
      sitemap: (await (await request.get("/sitemap.xml")).text()).includes(svc.slug),
      contact: (await (await request.get("/contact")).text()).includes(name),
      footer: (await (await request.get("/privacy")).text()).includes(name),
    }), { timeout: 8000 })
    .toEqual({ page: 200, sitemap: true, contact: true, footer: true });

  await request.patch(`/api/admin/services/${svc.id}`, { data: { slug: `${svc.slug}-new` } });
  await expect
    .poll(async () => (await request.get(`/services/${svc.slug}`)).status(), { timeout: 8000 })
    .toBe(404);

  expect((await request.delete(`/api/admin/services/${svc.id}`)).status()).toBe(200);
  await expect
    .poll(async () => (await request.get(`/services/${svc.slug}-new`)).status(), { timeout: 8000 })
    .toBe(404);
});

test("testimonials and team: create, show publicly, update, delete", async ({ request }) => {
  const cases = [
    {
      api: "/api/admin/testimonials",
      page: "/testimonials",
      nameField: "personName",
      data: { quote: "They doubled our weekly bookings.", role: "Owner", businessName: "Studio" },
    },
    {
      api: "/api/admin/team",
      page: "/about",
      nameField: "name",
      data: { role: "Editor", bio: "Edits high-retention reels.", photoUrl: "/brand/og-default.jpg" },
    },
  ];
  for (const c of cases) {
    const before = `Person ${uid()}`;
    const after = `Person ${uid()}`;
    const shows = async (name: string) => (await (await request.get(c.page)).text()).includes(name);

    const res = await request.post(c.api, {
      data: { ...c.data, [c.nameField]: before, isPublished: true },
    });
    expect(res.status()).toBe(201);
    const { id } = (await res.json()).data;
    await expect.poll(() => shows(before), { timeout: 8000 }).toBe(true);

    await request.patch(`${c.api}/${id}`, { data: { [c.nameField]: after } });
    await expect.poll(() => shows(after), { timeout: 8000 }).toBe(true);

    expect((await request.delete(`${c.api}/${id}`)).status()).toBe(200);
    await expect.poll(() => shows(after), { timeout: 8000 }).toBe(false);
  }
});

test("uploads are served straight away, with range support for video", async ({ request }) => {
  const upload = (name: string, mimeType: string, buffer: Buffer, resourceType: string) =>
    request.post("/api/upload/local", {
      multipart: { file: { name, mimeType, buffer }, folder: "projects", resourceType },
    });

  const created: string[] = [];
  try {
    const image = (await (await upload("a.png", "image/png", PNG, "image")).json()).data;
    created.push(image.url);
    const served = await request.get(image.url);
    expect(served.status()).toBe(200);
    expect(served.headers()["content-type"]).toBe("image/png");
    expect((await served.body()).equals(PNG)).toBe(true);

    const bytes = Buffer.from(Array.from({ length: 1000 }, (_, i) => i % 256));
    const video = (await (await upload("a.mp4", "video/mp4", bytes, "video")).json()).data;
    created.push(video.url);
    const part = await request.get(video.url, { headers: { range: "bytes=100-199" } });
    expect(part.status()).toBe(206);
    expect(part.headers()["content-range"]).toBe("bytes 100-199/1000");
    expect((await part.body()).equals(bytes.subarray(100, 200))).toBe(true);
  } finally {
    for (const url of created) fs.rmSync(path.join("public", url), { force: true });
  }
});

test("uploads reject scriptable SVG, wrong types and unknown folders", async ({ request }) => {
  const send = (name: string, mimeType: string, folder: string) =>
    request.post("/api/upload/local", {
      multipart: {
        file: { name, mimeType, buffer: Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'/>") },
        folder,
        resourceType: "image",
      },
    });
  for (const res of [
    await send("x.svg", "image/svg+xml", "site"),
    await send("x.html", "text/html", "site"),
    await send("x.png", "image/png", "../../src"),
  ]) {
    if (res.status() === 201) {
      fs.rmSync(path.join("public", (await res.json()).data.url), { force: true });
    }
    expect(res.status()).toBe(400);
  }
});

test("settings accept a partial update and appear on the site", async ({ request }) => {
  const original = (await (await request.get("/api/admin/settings")).json()).data;
  const address = `E2E Street ${uid()}`;
  try {
    const res = await request.patch("/api/admin/settings", { data: { address } });
    expect(res.status()).toBe(200);
    expect((await res.json()).data.companyName).toBe(original.companyName);
    await expect
      .poll(async () => (await (await request.get("/contact")).text()).includes(address), {
        timeout: 8000,
      })
      .toBe(true);
  } finally {
    await request.patch("/api/admin/settings", { data: { address: original.address } });
  }
});

test("editors cannot manage users, settings or delete enquiries", async () => {
  const editor = await pwRequest.newContext({ baseURL: BASE_URL, storageState: EDITOR_STATE });
  for (const [method, url] of [
    ["GET", "/api/admin/users"],
    ["POST", "/api/admin/users"],
    ["PATCH", "/api/admin/settings"],
    ["DELETE", "/api/admin/enquiries/any"],
  ] as const) {
    expect((await editor.fetch(url, { method, data: {} })).status(), url).toBe(403);
  }
  expect((await editor.get("/api/admin/projects")).status()).toBe(200);
  await editor.dispose();
});

async function signInApi(email: string, password: string) {
  const ctx = await pwRequest.newContext({
    baseURL: BASE_URL,
    storageState: { cookies: [], origins: [] },
  });
  const { csrfToken } = await (await ctx.get("/api/auth/csrf")).json();
  await ctx.post("/api/auth/callback/credentials", { form: { email, password, csrfToken } });
  return ctx;
}

test("deactivating or demoting a user takes effect on their live session", async ({ request }) => {
  const email = `temp-${uid()}@e2e.test`;
  const password = "Temp-Password-1";
  const user = (
    await (
      await request.post("/api/admin/users", {
        data: { email, password, name: "Temp Owner", role: "OWNER" },
      })
    ).json()
  ).data;
  const session = await signInApi(email, password);
  expect((await session.get("/api/admin/users")).status()).toBe(200);

  await request.patch(`/api/admin/users/${user.id}`, { data: { role: "EDITOR" } });
  expect((await session.get("/api/admin/users")).status()).toBe(403);

  await request.patch(`/api/admin/users/${user.id}`, { data: { isActive: false } });
  expect((await session.get("/api/admin/projects")).status()).toBe(401);
  const res = await session.get("/admin/projects", { maxRedirects: 0 });
  expect(await res.text()).not.toContain("Manage 9:16 video case studies");
  await session.dispose();
});

test("an owner can reset a password", async ({ request }) => {
  const email = `reset-${uid()}@e2e.test`;
  const user = (
    await (
      await request.post("/api/admin/users", {
        data: { email, password: "Old-Password-1", name: "Reset Me", role: "EDITOR" },
      })
    ).json()
  ).data;
  await request.patch(`/api/admin/users/${user.id}`, { data: { password: "New-Password-1" } });

  const oldLogin = await signInApi(email, "Old-Password-1");
  expect((await oldLogin.get("/api/admin/projects")).status()).toBe(401);
  const newLogin = await signInApi(email, "New-Password-1");
  expect((await newLogin.get("/api/admin/projects")).status()).toBe(200);
  await request.patch(`/api/admin/users/${user.id}`, { data: { isActive: false } });
  await Promise.all([oldLogin.dispose(), newLogin.dispose()]);
});

test("enquiries: export is safe for Excel, status updates, owner deletes", async ({ request }) => {
  const name = `=HYPERLINK("x") ${uid()}`;
  const id = (
    await (
      await request.post("/api/enquiries", {
        data: enquiry({ name }),
        headers: { "x-forwarded-for": uniqueIp() },
      })
    ).json()
  ).data.id;

  const csv = await (await request.get("/api/admin/enquiries/export")).text();
  const line = csv.split("\r\n").find((l) => l.includes(id))!;
  expect(line).not.toMatch(/,"?=HYPERLINK/);

  const updated = (
    await (
      await request.patch(`/api/admin/enquiries/${id}`, { data: { status: "CONTACTED" } })
    ).json()
  ).data;
  expect(updated.contactedAt).toBeTruthy();

  expect((await request.delete(`/api/admin/enquiries/${id}`)).status()).toBe(200);
  expect((await request.get(`/api/admin/enquiries/${id}`)).status()).toBe(404);
});
