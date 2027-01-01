import type { GeoFigure, XY } from '@/types'
import { along, circleThrough, polar, triangle } from '@/learning/math/geometry'

/**
 * Drawings of grade 10, module 4, built from the numbers of the task. The printed items and their
 * repeats with new numbers (variants.ts) use the same functions, and the tests measure every label
 * and the answer on the result, so a drawing always belongs to its task.
 */
const O: XY = [0, 0]
const rad = (deg: number) => (deg * Math.PI) / 180
const sin = (deg: number) => Math.sin(rad(deg))
const deg = (x: number) => `${x}°`
/** Numbers on a drawing have a decimal comma. */
const len = (x: number) => String(Number(x.toFixed(4))).replace('.', ',')
const right = (legA: number, legB: number) => ({ C: O, A: [0, legB] as XY, B: [legA, 0] as XY })

/* ---- t1: angles ---- */

export const adjacent = (a: number): GeoFigure => ({
  points: { A: [-5, 0], O, B: [5, 0], C: polar(4.5, 180 - a) }, segments: ['AB', 'OC'], angles: [{ at: 'AOC', label: deg(a) }], asks: { angle: 'COB' },
})
export const vertical = (a: number): GeoFigure => ({
  points: { A: [-5, 0], B: [5, 0], O, C: polar(5, 180 - a), D: polar(5, -a) }, segments: ['AB', 'CD'], angles: [{ at: 'AOC', label: deg(a) }], asks: { angle: 'BOD' },
})
/** AB ∥ CD cut by the secant through E (on AB) and F (on CD) at the angle `a`. */
export const secant = (a: number, given: 'AEF' | 'BEF'): GeoFigure => {
  const F: XY = [0, 0]
  const E = polar(3 / sin(a), a)
  return {
    points: { A: [E[0] - 3, 3], B: [E[0] + 3, 3], C: [-3, 0], D: [3, 0], E, F, M: polar(-1.4, a), N: polar(1.4, a, E) },
    hidden: ['M', 'N'], segments: ['AB', 'CD', 'MN'], angles: [{ at: given, label: deg(given === 'AEF' ? a : 180 - a) }], asks: { angle: 'EFD' },
  }
}
export const exterior = (a: number, b: number): GeoFigure => {
  const B = polar((6 * sin(180 - a - b)) / sin(b), a)
  return { points: { A: O, B, C: [6, 0], D: [10, 0] }, segments: ['AB', 'BC', 'AD'], angles: [{ at: 'BAC', label: deg(a) }, { at: 'ABC', label: deg(b) }], asks: { angle: 'BCD' } }
}
/** OB bisects AOC, OD lies inside AOB. */
export const bisectedAngle = (aod: number, doc: number): GeoFigure => ({
  points: { O, A: [6, 0], D: polar(6, aod), B: polar(6, (aod + doc) / 2), C: polar(6, aod + doc) },
  segments: ['OA', 'OD', 'OB', 'OC'], angles: [{ at: 'AOD', label: deg(aod) }], asks: { angle: 'BOD' },
})

/* ---- t2: circle ---- */

const circle5 = [{ center: O, r: 5 }]
export const centralAngle = (a: number): GeoFigure => ({
  points: { O, A: polar(5, 80), B: polar(5, -90 - a), C: polar(5, -90 + a) }, circles: circle5,
  segments: ['AB', 'AC', 'OB', 'OC'], angles: [{ at: 'BAC', label: deg(a) }], asks: { angle: 'BOC' },
})
export const sameArc = (a: number): GeoFigure => ({
  points: { A: polar(5, 120), D: polar(5, 55), B: polar(5, -90 - a), C: polar(5, -90 + a) }, circles: circle5,
  segments: ['AB', 'AC', 'DB', 'DC'], angles: [{ at: 'BAC', label: deg(a) }], asks: { angle: 'BDC' },
})
export const onDiameter = (a: number): GeoFigure => ({
  points: { A: [-5, 0], C: [5, 0], O, B: polar(5, 2 * a) }, circles: circle5,
  segments: ['AC', 'AB', 'BC'], angles: [{ at: 'BAC', label: deg(a) }], asks: { angle: 'ACB' },
})
/** Tangents from B to the circle of radius r, with the angle `b` between them. */
const tangents = (r: number, b: number): GeoFigure['points'] => ({ O, B: [-r / sin(b / 2), 0], A: polar(r, 90 + b / 2), C: polar(r, -(90 + b / 2)) })
export const tangentAngle = (aoc: number): GeoFigure => ({
  points: tangents(4, 180 - aoc), circles: [{ center: O, r: 4 }],
  segments: ['BA', 'BC', 'OA', 'OC'], angles: [{ at: 'AOC', label: deg(aoc) }], asks: { angle: 'ABC' },
})
export const tangentChord = (ab: number): GeoFigure => ({
  points: tangents(ab / Math.sqrt(3), 60), circles: [{ center: O, r: ab / Math.sqrt(3) }],
  segments: ['BA', 'BC', 'AC'], angles: [{ at: 'ABC', label: '60°' }], lengths: [{ seg: 'AB', label: len(ab) }], asks: { length: 'AC' },
})
export const chords = (ae: number, ec: number, be: number): GeoFigure => {
  const [A, C, B, D]: XY[] = [[-ae, 0], [ec, 0], polar(be, 65), polar((-ae * ec) / be, 65)]
  return {
    points: { A: A!, B: B!, C: C!, D: D!, E: O }, circles: [circleThrough(A!, B!, C!)], segments: ['AC', 'BD'],
    lengths: [{ seg: 'AE', label: len(ae) }, { seg: 'EC', label: len(ec) }, { seg: 'BE', label: len(be) }], asks: { length: 'ED' },
  }
}
export const touching = (r: number, q: number): GeoFigure => ({
  points: { O, P: [r + q, 0], M: [r, 0] }, hidden: ['M'], circles: [{ center: O, r }, { center: [r + q, 0], r: q }],
  segments: ['OP'], lengths: [{ seg: 'OM', label: len(r) }, { seg: 'MP', label: len(q) }],
})

/* ---- t3: triangles ---- */

export const isosceles = (base: number, side: number): GeoFigure => ({
  points: triangle(base, side, side), segments: ['AB', 'BC', 'CA'], equal: [['BC', 'CA']], lengths: [{ seg: 'AB', label: len(base) }], asks: { length: 'AC' },
})
export const isoscelesAngle = (b: number): GeoFigure => ({
  points: { B: O, A: polar(6, -90 - b / 2), C: polar(6, -90 + b / 2) }, segments: ['AB', 'BC', 'CA'],
  equal: [['AB', 'BC']], angles: [{ at: 'ABC', label: deg(b) }], asks: { angle: 'BAC' },
})
export const halved = (bd: number): GeoFigure => {
  const t = triangle(bd, (bd * 7) / 9, (bd * 6) / 9)
  return {
    points: { B: t.A, D: t.B, O: t.C, A: along(t.A, t.C, 2), C: along(t.B, t.C, 2) }, segments: ['AB', 'CD', 'BD', 'AC'],
    equal: [['AO', 'OB'], ['CO', 'OD']], lengths: [{ seg: 'BD', label: len(bd) }], asks: { length: 'AC' },
  }
}
export const isoscelesHeight = (base: number, side: number): GeoFigure => ({
  points: { ...triangle(base, side, side), D: [base / 2, 0] }, segments: ['AB', 'BC', 'CA', 'CD'],
  equal: [['BC', 'CA']], angles: [{ at: 'CDB', right: true }], asks: { length: 'CD' },
})
export const longestSide = (bc: number, ca: number): GeoFigure => ({ points: right(bc, ca), segments: ['AB', 'BC', 'CA'], asks: { length: 'AB' } })

/* ---- t4: similar triangles ---- */

export const thales = (bm: number, ma: number, nc: number): GeoFigure => {
  const [ab, bn] = [bm + ma, (bm * nc) / ma]
  const t = triangle(ab, bn + nc, ((ab + bn + nc) * 6) / 17)
  return {
    points: { ...t, M: along(t.B, t.A, bm / ab), N: along(t.B, t.C, bm / ab) }, segments: ['AB', 'BC', 'CA', 'MN'],
    lengths: [{ seg: 'BM', label: len(bm) }, { seg: 'MA', label: len(ma) }, { seg: 'NC', label: len(nc) }], asks: { length: 'BN' },
  }
}
export const nested = (ab: number, ac: number, mn: number): GeoFigure => {
  const t = triangle(ac, ab, ((ab + ac) * 19) / 45)
  return {
    points: { A: t.B, C: t.A, B: t.C, M: along(t.C, t.B, mn / ac), N: along(t.C, t.A, mn / ac) }, segments: ['AB', 'BC', 'CA', 'MN'],
    lengths: [{ seg: 'AC', label: len(ac) }, { seg: 'MN', label: len(mn) }], asks: { length: 'AM' },
  }
}
export const trapezium = (ad: number, bc: number, ab: number): GeoFigure => {
  const ae = (ab * ad) / (ad - bc)
  const t = triangle(ad, (ae * 14) / 15, ae) // A, D, E
  return {
    points: { A: t.A, D: t.B, E: t.C, B: along(t.C, t.A, bc / ad), C: along(t.C, t.B, bc / ad) }, segments: ['AD', 'AB', 'BC', 'CD', 'BE-', 'CE-'],
    lengths: [{ seg: 'AD', label: len(ad) }, { seg: 'BC', label: len(bc) }, { seg: 'AB', label: len(ab) }], asks: { length: 'AE' },
  }
}
export const inscribedSquare = (h: number, a: number): GeoFigure => {
  const s = (a * h) / (a + h)
  const A: XY = [a / 3, h]
  const C: XY = [a, 0]
  const [K, L] = [along(A, O, 1 - s / h), along(A, C, 1 - s / h)]
  return { points: { B: O, C, A, D: [a / 3, 0], K, L, M: [K[0], 0], N: [L[0], 0] }, segments: ['AB', 'BC', 'CA', 'AD-', 'KL', 'KM', 'LN'], asks: { length: 'LN' } }
}

/* ---- t5: medians, bisectors ---- */

export const midline = (ac: number): GeoFigure => {
  const t = triangle(ac, (ac * 11) / 14, (ac * 10) / 14)
  return {
    points: { A: t.A, C: t.B, B: t.C, M: along(t.B, t.C, 0.5), N: along(t.A, t.C, 0.5) }, segments: ['AB', 'BC', 'CA', 'AM', 'CN', 'MN'],
    lengths: [{ seg: 'AC', label: len(ac) }], asks: { length: 'MN' },
  }
}
export const centroid = (cm: number): GeoFigure => {
  const [A, B, M]: XY[] = [O, [cm, 0], [cm / 2, 0]]
  const C = polar(cm, 78, M)
  return {
    points: { A: A!, B: B!, C, M: M!, N: along(B!, C, 0.5), G: along(C, M!, 2 / 3) }, segments: ['AB', 'BC', 'CA', 'CM', 'AN'],
    equal: [['AM', 'MB'], ['BN', 'NC']], asks: { length: 'CG' },
  }
}
export const medial = (ab: number, bc: number, ca: number): GeoFigure => {
  const t = triangle(ab, bc, ca)
  return { points: { ...t, M: along(t.A, t.B, 0.5), N: along(t.B, t.C, 0.5), P: along(t.C, t.A, 0.5) }, segments: ['AB', 'BC', 'CA', 'MN', 'NP', 'PM'], asks: { perimeter: 'MNP' } }
}
export const bisector = (ak: number, kc: number, bc: number): GeoFigure => {
  const t = triangle(ak + kc, bc, (bc * ak) / kc) // A, C, B
  return {
    points: { A: t.A, C: t.B, B: t.C, K: [ak, 0] }, segments: ['AB', 'BC', 'CA', 'BK'], angles: [{ at: 'ABK' }, { at: 'KBC' }],
    lengths: [{ seg: 'AK', label: len(ak) }, { seg: 'KC', label: len(kc) }, { seg: 'BC', label: len(bc) }], asks: { length: 'AB' },
  }
}
export const cutOff = (mn: number, nc: number, ac: number): GeoFigure => {
  const bc = (nc * ac) / (ac - mn)
  const t = triangle(ac, bc, (ac + bc) * 0.45) // A, C, B
  return {
    points: { A: t.A, C: t.B, B: t.C, M: along(t.C, t.A, mn / ac), N: along(t.C, t.B, mn / ac) }, segments: ['AB', 'BC', 'CA', 'MN'],
    lengths: [{ seg: 'MN', label: len(mn) }, { seg: 'NC', label: len(nc) }, { seg: 'AC', label: len(ac) }], asks: { length: 'BN' },
  }
}
export const throughCentroid = (ab: number): GeoFigure => {
  const t = triangle(ab, ab * 0.8, ab * 0.7)
  const K: XY = [ab / 2, 0]
  return {
    points: { ...t, M: along(t.C, t.A, 2 / 3), N: along(t.C, t.B, 2 / 3), G: along(t.C, K, 2 / 3), K }, hidden: ['K'],
    segments: ['AB', 'BC', 'CA', 'MN', 'CK-'], lengths: [{ seg: 'AB', label: len(ab) }], asks: { length: 'MN' },
  }
}
export const medianLeg = (ac: number): GeoFigure => {
  const t = right(ac * Math.sqrt(3), ac)
  return {
    points: { ...t, M: along(t.A, t.B, 0.5) }, segments: ['AB', 'BC', 'CA', 'CM'], angles: [{ at: 'ACB', right: true }],
    lengths: [{ seg: 'AC', label: len(ac) }, { seg: 'CM', label: len(ac) }], asks: { length: 'BC' },
  }
}

/* ---- t6: metric relations ---- */

export const altitude = (ad: number, db: number, asks: 'CD' | 'AC'): GeoFigure => ({
  points: { A: O, B: [ad + db, 0], D: [ad, 0], C: [ad, Math.sqrt(ad * db)] }, segments: ['AB', 'BC', 'CA', 'CD'],
  angles: [{ at: 'ACB', right: true }, { at: 'CDB', right: true }], lengths: [{ seg: 'AD', label: len(ad) }, { seg: 'DB', label: len(db) }], asks: { length: asks },
})
/** Right triangle with its inscribed or circumscribed circle. */
export const legsAndCircle = (ac: number, bc: number, which: 'in' | 'out'): GeoFigure => {
  const c = Math.hypot(ac, bc)
  const r = (ac + bc - c) / 2
  return {
    points: right(bc, ac), circles: [which === 'in' ? { center: [r, r], r } : { center: [bc / 2, ac / 2], r: c / 2 }], segments: ['AB', 'BC', 'CA'],
    angles: [{ at: 'ACB', right: true }], lengths: [{ seg: 'AC', label: len(ac) }, { seg: 'BC', label: len(bc) }], asks: { radius: 0 },
  }
}
export const cosines = (ab: number, ac: number, a: number): GeoFigure => ({
  points: { A: O, B: [ab, 0], C: polar(ac, a) }, segments: ['AB', 'BC', 'CA'], angles: [{ at: 'BAC', label: deg(a) }],
  lengths: [{ seg: 'AB', label: len(ab) }, { seg: 'AC', label: len(ac) }], asks: { length: 'BC' },
})
export const sines = (a: number, b: number, bc: number): GeoFigure => ({
  points: { A: O, B: [(bc * sin(180 - a - b)) / sin(a), 0], C: polar((bc * sin(b)) / sin(a), a) }, segments: ['AB', 'BC', 'CA'],
  angles: [{ at: 'BAC', label: deg(a) }, { at: 'ABC', label: deg(b) }], lengths: [{ seg: 'BC', label: len(bc) }], asks: { length: 'AC' },
})
export const equilateral = (r: number): GeoFigure => {
  const half = r * Math.sqrt(3)
  return {
    points: { ...triangle(2 * half, 2 * half, 2 * half), O: [half, r], M: [half, 0] }, circles: [{ center: [half, r], r }],
    segments: ['AB', 'BC', 'CA', 'OM'], lengths: [{ seg: 'OM', label: len(r) }], asks: { perimeter: 'ABC' },
  }
}
