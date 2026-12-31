import { describe, it, expect } from 'vitest'
import { buildTopicCheck, buildModuleCheck, scoresByTopic } from './check'
import type { QuickItem } from '@/types'

const it_ = (id: string, topicId: string, difficulty: QuickItem['difficulty'] = 'basic', status: QuickItem['status'] = 'approved'): QuickItem => ({
  id, topicId, difficulty, status, subjectId: 'history', lang: 'ru', prompt: id, source: { page: 1 },
  type: 'mcq', options: ['a', 'b'], correct: 0,
})
const bank = [
  it_('a1', 'A', 'advanced'), it_('a2', 'A', 'intro'), it_('a3', 'A', 'basic'), it_('a4', 'A', 'intermediate'),
  it_('a5', 'A', 'basic'), it_('a6', 'A', 'basic'), it_('ad', 'A', 'basic', 'draft'),
  it_('b1', 'B'), it_('b2', 'B'), it_('b3', 'B'),
  it_('c1', 'C'),
]
const fixed = () => 0.42

describe('buildTopicCheck', () => {
  it('takes at most 5 approved items of the topic, easiest first, never drafts', () => {
    const check = buildTopicCheck(bank, 'A', { rng: fixed })
    expect(check).toHaveLength(5)
    expect(check.map((i) => i.id)).not.toContain('ad')
    expect(check.every((i) => i.topicId === 'A')).toBe(true)
    const rank = { intro: 0, basic: 1, intermediate: 2, advanced: 3 }
    const ranks = check.map((i) => rank[i.difficulty])
    expect([...ranks].sort()).toEqual(ranks)
  })
  it('returns fewer when the topic has fewer items, empty when none', () => {
    expect(buildTopicCheck(bank, 'C')).toHaveLength(1)
    expect(buildTopicCheck(bank, 'Z')).toEqual([])
  })
})

describe('items seen before', () => {
  it('come only when the unseen ones run out', () => {
    const seen = new Set(['a1', 'a2', 'a3'])
    for (let i = 0; i < 20; i++) {
      const ids = buildTopicCheck(bank, 'A', { seen }).map((x) => x.id)
      expect(ids).toHaveLength(5)
      expect(ids).toEqual(expect.arrayContaining(['a4', 'a5', 'a6']))
      expect(buildModuleCheck(bank, ['B'], { seen: new Set(['b1']) }).map((x) => x.id).sort()).toEqual(['b2', 'b3'])
    }
  })
})

describe('buildModuleCheck', () => {
  it('takes up to 2 items per topic, capped at 15, topics in module order', () => {
    const check = buildModuleCheck(bank, ['A', 'B', 'C'], { rng: fixed })
    expect(check.map((i) => i.topicId)).toEqual(['A', 'A', 'B', 'B', 'C'])
    const many = Array.from({ length: 10 }, (_, k) => [it_(`x${k}a`, `T${k}`), it_(`x${k}b`, `T${k}`)]).flat()
    expect(buildModuleCheck(many, Array.from({ length: 10 }, (_, k) => `T${k}`))).toHaveLength(15)
  })
})

describe('scoresByTopic', () => {
  it('averages item scores per topic', () => {
    const items = [it_('a1', 'A'), it_('a2', 'A'), it_('b1', 'B')]
    const res = [
      { itemId: 'a1', score: 1, correct: true, answered: true, expected: '' },
      { itemId: 'a2', score: 0, correct: false, answered: true, expected: '' },
      { itemId: 'b1', score: 1, correct: true, answered: true, expected: '' },
    ]
    expect(scoresByTopic(items, res)).toEqual({ A: 0.5, B: 1 })
  })
})
