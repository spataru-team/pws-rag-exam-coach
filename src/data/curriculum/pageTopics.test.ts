import { describe, it, expect } from 'vitest'
import type { Topic } from '@/types'
import { topicForPage, topicPageSpans } from './pageTopics'
import { getSubject } from '@/data/subjectRegistry'

const topic = (id: string, page?: number) =>
  ({ id, subjectId: 's', gradeLevel: 10, title: { en: id }, ...(page ? { metadata: { page } } : {}) }) as unknown as Topic

describe('topic page spans', () => {
  const spans = topicPageSpans([topic('b', 20), topic('a', 10), topic('nopage'), topic('c', 35)])

  it('sorts by page, each topic runs to the next one, the last one to the end of the book', () => {
    expect(spans).toEqual([
      { topicId: 'a', from: 10, to: 20 },
      { topicId: 'b', from: 20, to: 35 },
      { topicId: 'c', from: 35 },
    ])
  })

  it('maps pages to topics; front matter has no topic', () => {
    expect(topicForPage(spans, 3)).toBeUndefined()
    expect(topicForPage(spans, 10)).toBe('a')
    expect(topicForPage(spans, 19)).toBe('a')
    expect(topicForPage(spans, 20)).toBe('b')
    expect(topicForPage(spans, 400)).toBe('c')
  })

  it('lastPage ends the last topic, so appendix pages get no topic', () => {
    const s = topicPageSpans([topic('a', 10), topic('c', 35)], 40)
    expect(topicForPage(s, 40)).toBe('c')
    expect(topicForPage(s, 41)).toBeUndefined()
  })

  it('history grade 10: every lesson owns its first page', () => {
    const topics = getSubject('history')!.topicTree.filter((t) => t.gradeLevel === 10)
    const s = topicPageSpans(topics)
    for (const t of topics) expect(topicForPage(s, Number(t.metadata!.page))).toBe(t.id)
  })
})
