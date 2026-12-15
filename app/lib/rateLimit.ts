export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export function createRateLimiter(options: {
  maxRequests: number;
  windowMs: number;
}) {
  const buckets = new Map<string, number[]>();

  function check(key: string, now = Date.now()): RateLimitResult {
    const windowStart = now - options.windowMs;
    const recent = (buckets.get(key) ?? []).filter((ts) => ts > windowStart);

    if (recent.length >= options.maxRequests) {
      buckets.set(key, recent);
      return {
        allowed: false,
        remaining: 0,
        resetAt: recent[0] + options.windowMs,
      };
    }

    recent.push(now);
    buckets.set(key, recent);

    if (buckets.size > 5000) {
      for (const [k, timestamps] of buckets.entries()) {
        if (timestamps.every((ts) => ts <= windowStart)) {
          buckets.delete(k);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, options.maxRequests - recent.length),
      resetAt: now + options.windowMs,
    };
  }

  return { check };
}

export const defaultContactRateLimiter = createRateLimiter({
  maxRequests: 5,
  windowMs: 10 * 60 * 1000,
});
