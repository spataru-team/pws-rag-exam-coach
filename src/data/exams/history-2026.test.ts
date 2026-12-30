import { describe, expect, it } from 'vitest'
import { examPapersForStudent } from './index'
import { history12Sb26, history9Sb26 } from './history-2026'

describe.each([[history9Sb26, 50, 12], [history12Sb26, 100, 14]] as const)('$id', (paper, total, count) => {
  it('has the official points, in total and inside every task', () => {
    expect(paper.items).toHaveLength(count)
    expect(paper.totalPoints).toBe(total)
    expect(paper.items.reduce((s, i) => s + i.maxPoints, 0)).toBe(total)
    for (const i of paper.items) if (i.subCriteria) expect(i.subCriteria.reduce((s, c) => s + c.maxPoints, 0), i.id).toBe(i.maxPoints)
    expect(paper.items.map((i) => i.order)).toEqual(paper.items.map((_, k) => k + 1))
  })
})

it('the points of each part match the paper, and each grade gets its own paper', () => {
  const sum = (p: typeof history9Sb26, a: number, b: number) => p.items.slice(a - 1, b).reduce((s, i) => s + i.maxPoints, 0)
  expect([sum(history9Sb26, 1, 4), sum(history9Sb26, 5, 11), sum(history9Sb26, 12, 12)]).toEqual([12, 23, 15])
  expect([sum(history12Sb26, 1, 5), sum(history12Sb26, 6, 10), sum(history12Sb26, 11, 13), sum(history12Sb26, 14, 14)]).toEqual([24, 22, 19, 35])
  expect(examPapersForStudent('history', { grade: 9 })).toEqual([history9Sb26])
  expect(examPapersForStudent('history', { grade: 12, profile: 'umanist' })).toEqual([history12Sb26])
})

it('every task that refers to sources carries them', () => {
  for (const i of [...history9Sb26.items.slice(4), ...history12Sb26.items]) expect(i.sourceText!.length, i.id).toBeGreaterThan(300)
  expect(new Set(history12Sb26.items.map((i) => i.sourceText)).size).toBe(4)
})
