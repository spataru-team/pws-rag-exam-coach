/**
 * Abuse/cost guard for the public proxy. The in-memory limiter is best-effort: each Cloudflare
 * isolate keeps its own counters, so it stops a single misbehaving client or script but is not
 * a global quota. The hard money cap is the OpenAI project budget limit (see
 * docs/DEPLOY_CLOUDFLARE.md). The interface lets a Workers Rate Limiting / KV-backed limiter be
 * plugged in later without touching the handler.
 */
export interface RateLimiter {
  /** true = request may proceed (and is counted). */
  allow(key: string, limit: number, windowMs: number): boolean
}

export class MemoryRateLimiter implements RateLimiter {
  private buckets = new Map<string, { windowStart: number; count: number; windowMs: number }>()
  private lastSweep = 0
  private readonly now: () => number

  constructor(now: () => number = Date.now) {
    this.now = now
  }

  allow(key: string, limit: number, windowMs: number): boolean {
    const t = this.now()
    if (t - this.lastSweep > windowMs) this.sweep(t)
    const b = this.buckets.get(key)
    if (!b || t - b.windowStart >= b.windowMs) {
      this.buckets.set(key, { windowStart: t, count: 1, windowMs })
      return true
    }
    if (b.count >= limit) return false
    b.count++
    return true
  }

  size(): number {
    return this.buckets.size
  }

  private sweep(t: number): void {
    this.lastSweep = t
    for (const [k, b] of this.buckets) if (t - b.windowStart >= b.windowMs) this.buckets.delete(k)
  }
}

/** Per-address limits per minute. A class on one Wi-Fi shares an address, so chat allows 60.
 * Chat is the only route that costs money (OpenAI). */
export const RATE_LIMITS = {
  chat: { limit: 60, windowMs: 60_000 },
  embeddings: { limit: 120, windowMs: 60_000 },
  rerank: { limit: 60, windowMs: 60_000 },
} as const
