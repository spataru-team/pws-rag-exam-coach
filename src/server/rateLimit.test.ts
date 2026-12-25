import { describe, it, expect } from 'vitest'
import { MemoryRateLimiter } from './rateLimit'

describe('MemoryRateLimiter (fixed window)', () => {
  it('allows up to the limit per key within a window, then blocks', () => {
    let now = 0
    const rl = new MemoryRateLimiter(() => now)
    expect(rl.allow('chat:1.1.1.1', 2, 60_000)).toBe(true)
    expect(rl.allow('chat:1.1.1.1', 2, 60_000)).toBe(true)
    expect(rl.allow('chat:1.1.1.1', 2, 60_000)).toBe(false)
    expect(rl.allow('chat:2.2.2.2', 2, 60_000)).toBe(true) // other IP unaffected
    now = 60_001
    expect(rl.allow('chat:1.1.1.1', 2, 60_000)).toBe(true) // new window
  })

  it('evicts expired buckets so memory does not grow without bound', () => {
    let now = 0
    const rl = new MemoryRateLimiter(() => now)
    for (let i = 0; i < 100; i++) rl.allow(`k${i}`, 1, 1000)
    now = 5000
    rl.allow('fresh', 1, 1000)
    expect(rl.size()).toBe(1)
  })
})
