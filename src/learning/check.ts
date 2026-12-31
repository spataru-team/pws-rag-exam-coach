import type { QuickItem, QuickResult } from '@/types'

const RANK = { intro: 0, basic: 1, intermediate: 2, advanced: 3 } as const
export const TOPIC_CHECK_SIZE = 5
export const MODULE_CHECK_PER_TOPIC = 2
export const MODULE_CHECK_MAX = 15

interface Opts {
  /** Injectable randomness (tests); defaults to Math.random. */
  rng?: () => number
  /** Items answered in earlier checks: taken only when the unseen ones run out. */
  seen?: ReadonlySet<string>
}

function shuffled<T>(xs: T[], rng: () => number): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

/** A random sample of approved items of one topic, unseen ones first, then ordered easiest first. */
function sample(bank: QuickItem[], topicId: string, n: number, { rng = Math.random, seen }: Opts): QuickItem[] {
  const pool = bank.filter((i) => i.topicId === topicId && i.status === 'approved')
  return shuffled(pool, rng)
    .sort((a, b) => Number(seen?.has(a.id) ?? false) - Number(seen?.has(b.id) ?? false))
    .slice(0, n)
    .sort((a, b) => RANK[a.difficulty] - RANK[b.difficulty])
}

/** Topic check: ≈5 minutes, up to 5 approved items, varied on every retake. */
export function buildTopicCheck(bank: QuickItem[], topicId: string, opts: Opts = {}): QuickItem[] {
  return sample(bank, topicId, TOPIC_CHECK_SIZE, opts)
}

/** Module check (summative): up to 2 items per topic in module order, at most 15 items. */
export function buildModuleCheck(bank: QuickItem[], topicIds: string[], opts: Opts = {}): QuickItem[] {
  return topicIds.flatMap((id) => sample(bank, id, MODULE_CHECK_PER_TOPIC, opts)).slice(0, MODULE_CHECK_MAX)
}

/** Mean score per topic — one learning event per topic is recorded from this. */
export function scoresByTopic(items: QuickItem[], results: QuickResult[]): Record<string, number> {
  const byId = new Map(results.map((r) => [r.itemId, r.score]))
  const acc: Record<string, { sum: number; n: number }> = {}
  for (const it of items) {
    const s = byId.get(it.id) ?? 0
    const a = (acc[it.topicId] ??= { sum: 0, n: 0 })
    a.sum += s
    a.n++
  }
  return Object.fromEntries(Object.entries(acc).map(([k, v]) => [k, v.sum / v.n]))
}
