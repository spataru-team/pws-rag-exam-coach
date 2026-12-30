import { beforeAll, describe, expect, it } from 'vitest'
import { allLessons } from './index'
import { getSubject } from '@/data/subjectRegistry'
import { itemsForSubject } from '@/data/items'
import { answerLatex, gradeFinal } from '@/learning/math/grade'
import { angleAt } from '@/learning/math/geometry'
import { textMatches } from '@/learning/quickGrader'
import { loadMathParser } from '@/learning/math/parse'

beforeAll(async () => {
  await loadMathParser()
})

/** The slider can stop at the target, and does not start there. */
function reachable(t: { start: number; target: number; step?: number }, min: number, max: number) {
  const steps = (t.target - min) / (t.step ?? 0.5)
  expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-9)
  expect(t.target).toBeGreaterThanOrEqual(min)
  expect(t.target).toBeLessThanOrEqual(max)
  expect(t.start).not.toBe(t.target)
}

it('there is one lesson per topic', () => {
  expect(allLessons()).toHaveLength(24)
})

for (const lesson of allLessons()) {
  describe(`lesson ${lesson.topicId}`, () => {
    it('belongs to a real topic that also has a check', () => {
      expect(getSubject(lesson.subjectId ?? 'math')!.topicTree.some((t) => t.id === lesson.topicId)).toBe(true)
      expect(itemsForSubject(lesson.subjectId ?? 'math').some((i) => i.topicId === lesson.topicId)).toBe(true)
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
          reachable(g, g.slider?.min ?? g.x[0], g.slider?.max ?? g.x[1])
          const ys = g.curves.map((c) => c.fn(g.target, g.target))
          if (!g.slider) expect(ys.some((y, i) => ys.some((z, k) => k > i && Math.abs(y - z) < 1e-9))).toBe(true)
        }
        if (s.kind === 'figure') {
          reachable(s.figure, s.figure.slider.min, s.figure.slider.max)
          // Every labelled angle is as large on the drawing as its label says, wherever the slider stands.
          for (let v = s.figure.slider.min; v <= s.figure.slider.max; v += s.figure.step ?? 0.5) {
            const f = s.figure.figure(v)
            for (const a of f.angles ?? []) expect(angleAt(f, a.at)).toBeCloseTo(parseFloat(a.label!), 6)
          }
        }
        if (s.kind === 'choice') expect(s.options[s.correct]).toBeDefined()
        if (s.kind === 'text') for (const a of s.accepted) expect(textMatches(a, s.accepted, true)).toBe(true)
        if (s.kind === 'answer') {
          expect(gradeFinal(s.answer, s.answer.kind === 'interval' ? s.answer.value : answerLatex(s.answer)).score).toBe(1)
          expect(gradeFinal(s.answer, s.answer.kind === 'interval' ? '(998;999)' : '999').score).toBe(0)
        }
      }
    })
  })
}
