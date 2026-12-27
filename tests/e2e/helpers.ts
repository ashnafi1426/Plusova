import crypto from "crypto";

export const uid = () => crypto.randomUUID().slice(0, 8);

/** A unique client IP, so tests do not share one rate-limit bucket. */
export const uniqueIp = () =>
  `10.${crypto.randomInt(256)}.${crypto.randomInt(256)}.${crypto.randomInt(1, 255)}`;

export const enquiry = (overrides: Record<string, unknown> = {}) => ({
  name: "E2E Tester",
  phone: "0911 22 33 44",
  message: "We would like vertical videos for our salon launch.",
  sourcePage: "/contact",
  turnstileToken: "XXXX.DUMMY.TOKEN.XXXX",
  website: "",
  ...overrides,
});

export const project = (overrides: Record<string, unknown> = {}) => ({
  title: `E2E Project ${uid()}`,
  clientName: "E2E Client",
  industry: "FOOD",
  summary: "Short-form coffee reels and launch ads.",
  problem: "Low weekday foot traffic.",
  solution: "Shot six vertical reels and ran local ads.",
  posterUrl: "/brand/og-default.jpg",
  ...overrides,
});
