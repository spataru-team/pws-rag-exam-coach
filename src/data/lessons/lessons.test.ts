import { beforeAll, describe, expect, it } from 'vitest'
import { allLessons } from './index'
import { getSubject } from '@/data/subjectRegistry'
import { itemsForSubject } from '@/data/items'
import { answerLatex, gradeFinal } from '@/learning/math/grade'
import { loadMathParser } from '@/learning/math/parse'

beforeAll(async () => {
  await loadMathParser()
})

for (const lesson of allLessons()) {
  describe(`lesson ${lesson.topicId}`, () => {
    it('belongs to a real topic that also has a check', () => {
      expect(getSubject('math')!.topicTree.some((t) => t.id === lesson.topicId)).toBe(true)
      expect(itemsForSubject('math').some((i) => i.topicId === lesson.topicId)).toBe(true)
    })
    it('has every text in three languages, with the same formulas', () => {
      const formulas = (s: string) => [...s.matchAll(/\$[^$]+\$/g)].map((m) => m[0]).sort()
      const texts = [lesson.title, ...lesson.steps.flatMap((s) => [s.title, s.text, s.done, ...('retry' in s ? [s.retry] : []), ...(s.kind === 'choice' ? s.options : [])])]
      for (const t of texts) {
        expect(t.ru && t.en && t.ro).toBeTruthy()
        expect(t.en + t.ro).not.toMatch(/[\u0400-\u04FF]/)
        expect(formulas(t.en)).toEqual(formulas(t.ru))
        expect(formulas(t.ro)).toEqual(formulas(t.ru))
      }
    })
    it('graph targets are reachable points where two curves meet; answers grade as right', () => {
      for (const s of lesson.steps) {
        if (s.kind === 'graph') {
          const g = s.graph
          expect(((g.target - g.x[0]) / 0.5) % 1).toBe(0)
          expect(g.start).not.toBe(g.target)
          const ys = g.curves.map((c) => c.fn(g.target))
          expect(ys.some((y, i) => ys.some((z, k) => k > i && Math.abs(y - z) < 1e-9))).toBe(true)
        }
        if (s.kind === 'answer') expect(gradeFinal(s.answer, answerLatex(s.answer)).score).toBe(1)
      }
    })
  })
}
