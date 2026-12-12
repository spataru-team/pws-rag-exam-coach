import { describe, it, expect } from 'vitest'
import { maps, mapHeight, project } from './index'

describe('maps', () => {
  it('every region lies inside its map and region ids are unique', () => {
    for (const m of maps) {
      const ids = m.regions.map((r) => r.id)
      expect(new Set(ids).size).toBe(ids.length)
      const h = mapHeight(m)
      for (const r of m.regions) {
        const pts = r.shape.type === 'point' ? [[r.shape.lon, r.shape.lat]] : r.shape.coords
        for (const [lon, lat] of pts) {
          const [x, y] = project(m, lon!, lat!)
          expect(x, `${m.id}/${r.id}`).toBeGreaterThan(0)
          expect(x).toBeLessThan(m.width)
          expect(y, `${m.id}/${r.id}`).toBeGreaterThan(0)
          expect(y).toBeLessThan(h)
        }
      }
    }
  })

  it('projection maps the bbox corners to the image corners', () => {
    const m = maps[0]!
    expect(project(m, m.bbox[0], m.bbox[3])).toEqual([0, 0])
    expect(project(m, m.bbox[2], m.bbox[1])).toEqual([m.width, mapHeight(m)])
  })
})
