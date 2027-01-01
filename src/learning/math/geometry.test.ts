import { beforeAll, describe, expect, it } from 'vitest'
import { itemBank } from '@/data/items'
import { expectDrawingFits } from './drawingFits'
import { loadMathParser } from './parse'

beforeAll(async () => {
  await loadMathParser()
})

const drawn = itemBank.filter((i) => i.figure)

/** The drawing is a second, independent check of the key: it is built from the givens and measured. */
describe('geometry drawings agree with their tasks', () => {
  it('there are drawings to check', () => {
    expect(drawn.length).toBeGreaterThan(30)
  })

  it.each(drawn.map((i) => [i.id, i] as const))('%s: labels, ticks and the key match the drawing', (_, item) => expectDrawingFits(item))
})
