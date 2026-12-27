import { describe, it, expect, beforeEach } from "vitest";
import {
  checkInMemoryRateLimit,
  checkRateLimit,
  clearInMemoryRateLimits,
} from "@/lib/rate-limit";

describe("rate-limit fallback", () => {
  beforeEach(() => {
    clearInMemoryRateLimits();
  });

  it("allows up to the preset limit and blocks subsequent calls until window expires", () => {
    const t0 = 1_700_000_000_000;
    for (let i = 0; i < 5; i += 1) {
      const res = checkInMemoryRateLimit("enquiry", "1.2.3.4", t0 + i * 1000);
      expect(res.success).toBe(true);
      expect(res.remaining).toBe(4 - i);
    }

    const blocked = checkInMemoryRateLimit("enquiry", "1.2.3.4", t0 + 10_000);
    expect(blocked.success).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // After 1 hour window passes, requests are allowed again
    const afterWindow = checkInMemoryRateLimit("enquiry", "1.2.3.4", t0 + 60 * 60 * 1000 + 1);
    expect(afterWindow.success).toBe(true);
  });

  it("falls back to in-memory limiter when Upstash is not configured", async () => {
    const res = await checkRateLimit("login", "owner@keydigital.et");
    expect(res.success).toBe(true);
    expect(res.limit).toBe(5);
  });
});
