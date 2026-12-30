import { describe, expect, it } from 'vitest'
import { gradeDeterministicCriterion, gradeShortDeterministic } from '@/learning/baremGrader'
import { math9Sb26 } from './math9-sb26'
import { romanianEs26a, romanianEs26b, romanianSs26 } from './romanian-2026-other'

describe.each([math9Sb26, romanianSs26, romanianEs26a, romanianEs26b])('$id (official grade 9 paper)', (paper) => {
  it('has the official 50 points, step by step, and tasks in order', () => {
    expect(paper.items.reduce((s, i) => s + i.maxPoints, 0)).toBe(50)
    expect(paper.totalPoints).toBe(50)
    for (const i of paper.items) if (i.subCriteria) expect(i.subCriteria.reduce((s, c) => s + c.maxPoints, 0), i.id).toBe(i.maxPoints)
    expect(paper.items.map((i) => i.order)).toEqual(paper.items.map((_, k) => k + 1))
    expect(new Set(paper.items.map((i) => i.id)).size).toBe(paper.items.length)
  })
})

describe('Romanian papers', () => {
  it('carry a skill on every item or step, and no cedilla letters', () => {
    for (const p of [romanianSs26, romanianEs26a, romanianEs26b]) {
      for (const i of p.items) for (const x of i.subCriteria ?? [i]) expect(x.skillTag, i.id).toBeTruthy()
      expect(JSON.stringify(p)).not.toMatch(/[şţŞŢ]/)
    }
    expect(romanianEs26a.items.slice(4, 6).map((i) => i.skillTag)).toEqual(['concluzii', 'portret-caracterizare'])
  })
})

describe('math9-sb26 keys', () => {
  const short = (n: number, answer: string) => gradeShortDeterministic(math9Sb26.items[n - 1]!, answer).awarded
  it('boxes: the sign of a number counts', () => {
    expect(short(1, '-4; 5; -20')).toBe(3)
    expect(short(1, 'a = −4, b = 5, a·b = −20')).toBe(3)
    expect(short(1, '4; 5; 20')).toBe(1)
    expect(short(2, '5 см; 30°')).toBe(2)
    expect(short(5, '(2; 4)')).toBe(2)
    expect(short(5, '-2')).toBe(0)
  })
  it('final answers fit the problems', () => {
    const x = [2 - 6, -15 / -3]
    expect(x[0]! * x[1]!).toBe(-20)
    expect((6 / Math.sqrt(3) - 6 * Math.sqrt(3)) / Math.sqrt(75) + 9 / 5).toBeCloseTo(1)
    expect((Math.sqrt(12 ** 2 - 6 ** 2) / 2) * 6 / 2).toBeCloseTo(9 * Math.sqrt(3))
    expect([4 * 8 + 6 * 12, 8 + 12]).toEqual([104, 20])
    expect(Math.PI * (36 * 11 - (4 / 3) * 27)).toBeGreaterThan(1000)
    const e = (n: number) => (5 * n * n - 5 * n) / (n ** 3 - n)
    expect(Array.from({ length: 200 }, (_, i) => i + 2).filter((n) => Math.abs(e(n) - Math.round(e(n))) < 1e-12 && Math.round(e(n)) > 0)).toEqual([4])
    for (const i of math9Sb26.items) {
      const c = i.subCriteria?.find((s) => s.gradeMode === 'deterministic')
      if (c) expect(gradeDeterministicCriterion(c, i.acceptedAnswers!, `Решение\nОтвет: ${i.acceptedAnswers![0]}`).awarded, i.id).toBe(1)
    }
  })
})
