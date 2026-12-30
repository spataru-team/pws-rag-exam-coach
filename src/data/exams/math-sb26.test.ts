import { describe, expect, it } from 'vitest'
import { mathSb26 as paper } from './math-sb26'

describe('math-sb26 (the whole official paper)', () => {
  it('adds up to the official 100 points, step by step', () => {
    expect(paper.items.reduce((s, i) => s + i.maxPoints, 0)).toBe(paper.totalPoints)
    for (const i of paper.items) expect(i.subCriteria?.reduce((s, c) => s + c.maxPoints, 0), i.id).toBe(i.maxPoints)
    expect([...new Set(paper.items.map((i) => i.order))]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  })

  it('keeps "- 2" of task 1 under the cube root: only then is the key right', () => {
    expect(paper.items[0]?.prompt).toContain('\\sqrt[3]{\\frac{34}{125}-2}')
    expect(0.2 + Math.cbrt(34 / 125 - 2)).toBeCloseTo(Number(paper.items[0]?.acceptedAnswers?.[0]))
  })
})
