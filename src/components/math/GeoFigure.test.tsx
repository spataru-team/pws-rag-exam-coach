import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { itemBank } from '@/data/items'
import { withNewNumbers } from '@/learning/variants'
import type { GeoFigure } from '@/types'
import { GeoFigureView } from './GeoFigure'

const texts = (figure: GeoFigure) =>
  [...renderToStaticMarkup(<GeoFigureView figure={figure} label="" />).matchAll(/<text x="([^"]+)" y="([^"]+)"[^>]*>([^<]*)</g)]
    .map((m) => ({ x: Number(m[1]), y: Number(m[2]), s: m[3]! }))
const lcg = (seed: number) => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648

/** Letters and numbers on a drawing must stay readable for any numbers of the task. */
describe('labels on drawings do not cover each other', () => {
  it.each(itemBank.filter((i) => i.figure).map((i) => [i.id, i] as const))('%s', (_, item) => {
    const random = lcg(7)
    for (const figure of [item.figure!, ...Array.from({ length: 80 }, () => withNewNumbers(item, random).figure!)]) {
      const all = texts(figure)
      expect(all.length).toBeGreaterThan(2)
      all.forEach((a, i) => all.slice(i + 1).forEach((b) => {
        // Half of the two widths (about 7 units a character) or one line of height apart.
        const apart = Math.abs(a.x - b.x) >= 3.3 * (a.s.length + b.s.length) || Math.abs(a.y - b.y) >= 11
        expect(apart, `"${a.s}" and "${b.s}" in ${JSON.stringify(figure.lengths ?? figure.angles)}`).toBe(true)
      }))
    }
  })
})
