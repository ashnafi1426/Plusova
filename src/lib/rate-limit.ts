import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitPreset = "enquiry" | "login" | "api";

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  retryAfterSeconds: number;
}

interface PresetConfig {
  limit: number;
  windowMs: number;
  windowDuration: `${number} ${"s" | "m" | "h" | "d"}`;
}

const PRESETS: Record<RateLimitPreset, PresetConfig> = {
  enquiry: { limit: 5, windowMs: 60 * 60 * 1000, windowDuration: "1 h" },
  login: { limit: 5, windowMs: 15 * 60 * 1000, windowDuration: "15 m" },
  api: { limit: 60, windowMs: 60 * 1000, windowDuration: "1 m" },
};

const memoryBuckets = new Map<string, number[]>();

function isUpstashConfigured(): boolean {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;
  if (url.includes("example.upstash.io") || token.startsWith("dev_")) {
    return false;
  }
  return true;
}

let upstashLimiters: Record<RateLimitPreset, Ratelimit> | null = null;

function getUpstashLimiter(preset: RateLimitPreset): Ratelimit | null {
  if (!isUpstashConfigured()) return null;

  if (!upstashLimiters) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    upstashLimiters = {
      enquiry: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(PRESETS.enquiry.limit, PRESETS.enquiry.windowDuration),
        prefix: "kd:rl:enquiry",
      }),
      login: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(PRESETS.login.limit, PRESETS.login.windowDuration),
        prefix: "kd:rl:login",
      }),
      api: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(PRESETS.api.limit, PRESETS.api.windowDuration),
        prefix: "kd:rl:api",
      }),
    };
  }

  return upstashLimiters[preset];
}

export function checkInMemoryRateLimit(
  preset: RateLimitPreset,
  identifier: string,
  now = Date.now()
): RateLimitResult {
  const { limit, windowMs } = PRESETS[preset];
  const key = `${preset}:${identifier}`;
  const cutoff = now - windowMs;
  const existing = (memoryBuckets.get(key) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= limit) {
    const oldest = existing[0] ?? now;
    const reset = oldest + windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((reset - now) / 1000));
    memoryBuckets.set(key, existing);
    return {
      success: false,
      limit,
      remaining: 0,
      reset,
      retryAfterSeconds,
    };
  }

  existing.push(now);
  memoryBuckets.set(key, existing);
  return {
    success: true,
    limit,
    remaining: Math.max(0, limit - existing.length),
    reset: now + windowMs,
    retryAfterSeconds: 0,
  };
}

export function clearInMemoryRateLimits(): void {
  memoryBuckets.clear();
}

export async function resetRateLimit(
  preset: RateLimitPreset,
  identifier: string
): Promise<void> {
  memoryBuckets.delete(`${preset}:${identifier}`);
  try {
    await getUpstashLimiter(preset)?.resetUsedTokens(identifier);
  } catch (error) {
    console.warn("Could not reset Upstash rate limit:", error);
  }
}

export async function checkRateLimit(
  preset: RateLimitPreset,
  identifier: string
): Promise<RateLimitResult> {
  const limiter = getUpstashLimiter(preset);
  if (!limiter) {
    return checkInMemoryRateLimit(preset, identifier);
  }

  try {
    const res = await limiter.limit(identifier);
    const retryAfterSeconds = res.success
      ? 0
      : Math.max(1, Math.ceil((res.reset - Date.now()) / 1000));
    return {
      success: res.success,
      limit: res.limit,
      remaining: res.remaining,
      reset: res.reset,
      retryAfterSeconds,
    };
  } catch (error) {
    console.warn("Upstash rate limit error, falling back to in-memory limiter:", error);
    return checkInMemoryRateLimit(preset, identifier);
  }
}
