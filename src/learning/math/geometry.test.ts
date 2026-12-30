import { beforeAll, describe, expect, it } from 'vitest'
import { itemBank } from '@/data/items'
import { angleAt, lengthOf, measureAsked } from './geometry'
import { evaluate } from './evaluate'
import { loadMathParser, parseMath } from './parse'

beforeAll(async () => {
  await loadMathParser()
})

const value = (s: string) => evaluate(parseMath(s))
const drawn = itemBank.filter((i) => i.figure)

/** The drawing is a second, independent check of the key: it is built from the givens and measured. */
describe('geometry drawings agree with their tasks', () => {
  it('there are drawings to check', () => {
    expect(drawn.length).toBeGreaterThan(30)
  })

  for (const item of drawn) {
    const f = item.figure!
    it(`${item.id}: labels, ticks and the key match the drawing`, () => {
      for (const s of [...f.segments, ...(f.lengths ?? []).map((l) => l.seg), ...(f.equal ?? []).flat()]) {
        expect(f.points[s[0]!], s).toBeDefined()
        expect(f.points[s[1]!], s).toBeDefined()
      }
      for (const a of f.angles ?? []) {
        if (a.right) expect(angleAt(f, a.at), a.at).toBeCloseTo(90, 6)
        else if (a.label) expect(angleAt(f, a.at), a.at).toBeCloseTo(parseFloat(a.label), 6)
      }
      for (const l of f.lengths ?? []) expect(lengthOf(f, l.seg), l.seg).toBeCloseTo(value(l.label), 6)
      for (const group of f.equal ?? []) for (const s of group) expect(lengthOf(f, s), s).toBeCloseTo(lengthOf(f, group[0]!), 6)
      const measured = measureAsked(f)
      if (measured !== undefined && item.type === 'math' && item.answer.kind === 'number') {
        expect(measured, 'the key, measured on the drawing').toBeCloseTo(value(item.answer.value), 6)
      }
      // Every number written on the drawing is also in the text (screen readers, small screens).
      for (const l of [...(f.angles ?? []), ...(f.lengths ?? [])]) {
        if (l.label) expect(item.prompt.replace(/\{,\}/g, ',')).toContain(l.label.replace('°', ''))
      }
    })
  }
})
