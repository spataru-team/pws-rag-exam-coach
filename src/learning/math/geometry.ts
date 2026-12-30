import type { GeoFigure, XY } from '@/types'

/** Plane-geometry helpers: building drawings from exact data and measuring them back. */
const RAD = Math.PI / 180

export const polar = (r: number, deg: number, from: XY = [0, 0]): XY => [from[0] + r * Math.cos(deg * RAD), from[1] + r * Math.sin(deg * RAD)]
export const dist = (a: XY, b: XY): number => Math.hypot(a[0] - b[0], a[1] - b[1])
/** The point that divides AB so that AP : AB = k. */
export const along = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]

/** Triangle by its three sides: A at the origin, B on the x-axis, C above. */
export function triangle(ab: number, bc: number, ca: number): { A: XY; B: XY; C: XY } {
  const x = (ab * ab + ca * ca - bc * bc) / (2 * ab)
  return { A: [0, 0], B: [ab, 0], C: [x, Math.sqrt(ca * ca - x * x)] }
}

/** Circle through three points. */
export function circleThrough(a: XY, b: XY, c: XY): { center: XY; r: number } {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  const s = (p: XY) => p[0] ** 2 + p[1] ** 2
  const center: XY = [
    (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d,
    (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d,
  ]
  return { center, r: dist(center, a) }
}

/** Angle in degrees at the middle letter of `at`, 0…180. */
export function angleAt(f: GeoFigure, at: string): number {
  const [p, v, q] = [...at].map((n) => f.points[n]!) as [XY, XY, XY]
  const a = Math.atan2(p[1] - v[1], p[0] - v[0]) - Math.atan2(q[1] - v[1], q[0] - v[0])
  const deg = Math.abs(a / RAD) % 360
  return deg > 180 ? 360 - deg : deg
}

export const lengthOf = (f: GeoFigure, seg: string): number => dist(f.points[seg[0]!]!, f.points[seg[1]!]!)

/** Measures what the task asks for, in the units of the drawing. */
export function measureAsked(f: GeoFigure): number | undefined {
  const a = f.asks
  if (!a) return undefined
  if ('angle' in a) return angleAt(f, a.angle)
  if ('length' in a) return lengthOf(f, a.length)
  if ('radius' in a) return f.circles![a.radius]!.r
  const pts = [...('perimeter' in a ? a.perimeter : a.area)].map((n) => f.points[n]!)
  if ('perimeter' in a) return pts.reduce((s, p, i) => s + dist(p, pts[(i + 1) % pts.length]!), 0)
  return Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]!; return s + p[0] * q[1] - q[0] * p[1] }, 0)) / 2
}
