import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type Limiter = { limit: (key: string) => Promise<{ success: boolean }> };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;

/**
 * In-memory sliding window. On serverless it only limits within one warm instance,
 * so it is a fallback; set the Upstash variables for a limit shared across instances.
 */
export function createMemoryLimiter(max = MAX_REQUESTS, windowMs = WINDOW_MS, now: () => number = Date.now): Limiter {
  const hits = new Map<string, number[]>();
  return {
    async limit(key) {
      const t = now();
      const recent = (hits.get(key) ?? []).filter((ts) => t - ts < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return { success: false };
      }
      recent.push(t);
      hits.set(key, recent);
      if (hits.size > 5000) hits.delete(hits.keys().next().value as string);
      return { success: true };
    },
  };
}

let shared: Limiter | null = null;

export function getLimiter(): Limiter {
  if (shared) return shared;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const ratelimit = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
      prefix: "portfolio-contact",
      timeout: 3000,
    });
    shared = { limit: (key) => ratelimit.limit(key) };
  } else {
    shared = createMemoryLimiter();
  }
  return shared;
}
