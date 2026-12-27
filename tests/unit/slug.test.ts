import { describe, it, expect, vi, beforeEach } from "vitest";

const findUniqueProjectMock = vi.fn();
const findUniqueServiceMock = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    project: { findUnique: (...args: unknown[]) => findUniqueProjectMock(...args) },
    service: { findUnique: (...args: unknown[]) => findUniqueServiceMock(...args) },
  },
}));

import { slugify, ensureUniqueSlug } from "@/lib/slug";

describe("slugify", () => {
  it("converts titles to clean lowercase kebab-case slugs", () => {
    expect(slugify("Sample: Nail Artist Reels & Growth!")).toBe(
      "sample-nail-artist-reels-growth"
    );
    expect(slugify("  Websites & Landing Pages  ")).toBe("websites-landing-pages");
    expect(slugify("Brand's Identity")).toBe("brands-identity");
  });
});

describe("ensureUniqueSlug", () => {
  beforeEach(() => {
    findUniqueProjectMock.mockReset();
    findUniqueServiceMock.mockReset();
  });

  it("returns base slug when no collision exists", async () => {
    findUniqueProjectMock.mockResolvedValueOnce(null);
    const slug = await ensureUniqueSlug("project", "New Campaign");
    expect(slug).toBe("new-campaign");
  });

  it("appends incremental suffix on collision and skips own id", async () => {
    findUniqueProjectMock
      .mockResolvedValueOnce({ id: "other-1" })
      .mockResolvedValueOnce({ id: "other-2" })
      .mockResolvedValueOnce(null);

    const slug = await ensureUniqueSlug("project", "New Campaign");
    expect(slug).toBe("new-campaign-3");

    findUniqueServiceMock.mockResolvedValueOnce({ id: "svc-1" });
    const sameSlug = await ensureUniqueSlug("service", "Paid Ads", "svc-1");
    expect(sameSlug).toBe("paid-ads");
  });
});
