import type { Topic } from '@/types'

/** A topic's page span in its textbook: [from, to) in printed pages; `to` undefined = end of book. */
export interface TopicPageSpan {
  topicId: string
  from: number
  to?: number
}

/**
 * Page spans of a grade's curriculum topics, from each topic's `metadata.page` (its first
 * printed page). A topic runs until the next topic starts; the last one until `lastPage`
 * (inclusive) if given — so a glossary or project appendix isn't counted as the last lesson —
 * else to the end of the book. Topics without a page are skipped.
 */
export function topicPageSpans(topics: readonly Topic[], lastPage?: number): TopicPageSpan[] {
  const paged = topics
    .map((t) => ({ topicId: t.id, from: Number(t.metadata?.page) }))
    .filter((t) => Number.isInteger(t.from) && t.from > 0)
    .sort((a, b) => a.from - b.from)
  return paged.map((t, i) => {
    const next = paged.slice(i + 1).find((n) => n.from > t.from)
    if (next) return { ...t, to: next.from }
    return lastPage !== undefined ? { ...t, to: lastPage + 1 } : { ...t }
  })
}

/**
 * The topic a printed page belongs to, or undefined for pages before the first topic
 * (cover, contents, introduction). If two topics start on the same page, the first one wins.
 */
export function topicForPage(spans: readonly TopicPageSpan[], page: number): string | undefined {
  for (const s of spans) {
    if (page >= s.from && (s.to === undefined || page < s.to)) return s.topicId
  }
  return undefined
}
