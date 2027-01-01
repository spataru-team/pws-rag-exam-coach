import { beforeAll, describe, expect, it } from 'vitest'
import type { MathAnswer, QuickItem } from '@/types'
import { itemBank, itemTranslation, localizeItem } from '@/data/items'
import { mathVariants, type Made } from '@/data/items/math/variants'
import { evalSafe } from './math/evaluate'
import { agrees, findRoots } from './math/compare'
import { angleAt, dist, lengthOf } from './math/geometry'
import { expectDrawingFits } from './math/drawingFits'
import { gradeFinal } from './math/grade'
import { parseIntervalSet } from './math/intervals'
import { loadMathParser, parseMath, type MathNode } from './math/parse'
import { validateQuickItem } from './quickGrader'
import { applyMade, makeRng, withNewNumbers } from './variants'

const DRAWS = 60
const byId = new Map(itemBank.map((i) => [i.id, i]))
const formulas = (s: string) => [...s.matchAll(/\$([^$]*)\$/g)].map((m) => m[1]!)
const lcg = (seed: number) => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
const typed = (a: MathAnswer) => (a.kind === 'roots' ? a.values.join(';') : a.value)
const value = (s: string) => evalSafe(parseMath(s), {})

/** Every made item of a rule: many draws, seeded, so that a failure can be repeated. */
const drawsOf = (id: string): Made[] => {
  const rule = mathVariants[id]!
  const rng = makeRng(lcg([...id].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 2147483648))
  return Array.from({ length: DRAWS }, () => rule.make(...rule.draw(rng)))
}

beforeAll(() => loadMathParser())

describe.each(Object.keys(mathVariants))('%s', (id) => {
  const item = byId.get(id) as Extract<QuickItem, { type: 'math' | 'mathSteps' }>
  const rule = mathVariants[id]!

  it('gives the printed item and its key for the printed numbers', () => {
    expect(item).toBeDefined()
    const made = rule.make(...rule.base)
    if (item.type === 'mathSteps') expect(made.start).toBe(item.start)
    else {
      expect(made.m ?? made.w).toBeDefined()
      if (made.m) expect(made.m).toEqual(formulas(item.prompt))
      // Putting the printed numbers back gives the printed words, drawing included.
      expect(applyMade(item, made).prompt).toBe(item.prompt)
    }
    expect(JSON.stringify(made.figure)).toBe(JSON.stringify(item.figure))
    expect(made.a.kind).toBe(item.answer.kind)
    expect(gradeFinal(item.answer, typed(made.a)).score).toBe(1)
    expect(gradeFinal(made.a, typed(item.answer)).score).toBe(1)
  })

  it('gives readable items with a key that earns full marks, and enough different ones', () => {
    const all = drawsOf(id)
    for (const made of all) {
      const v = applyMade(item, made)
      expect(validateQuickItem(v), JSON.stringify(made)).toEqual([])
      expect(gradeFinal(made.a, typed(made.a)).score, JSON.stringify(made)).toBe(1)
      if (v.figure) expectDrawingFits(v)
      expect(JSON.stringify(made)).not.toMatch(/NaN|undefined|Infinity|\+-|--|[^\d,}]0x/)
    }
    expect(new Set(all.map((m) => JSON.stringify(m))).size).toBeGreaterThanOrEqual(5)
  })
})

/* The keys are recomputed from the new formula alone, without the rule's own arithmetic. */
describe('keys of new numbers, recomputed from the task', () => {
  const REL = /(\\ge|\\le|<|>|=)/
  // The textbooks write division with a colon.
  const side = (s: string) => parseMath(s.trim().replace(/:/g, '\\div '))
  const at = (n: MathNode, x: number) => evalSafe(n, { x })
  let equations = 0
  let inequalities = 0
  let computed = 0
  let identities = 0

  it.each(Object.keys(mathVariants))('%s', (id) => {
    const item = byId.get(id)!
    for (const made of drawsOf(id)) {
      const task = made.start ?? (made.m?.length === 1 && !made.w ? made.m[0]! : undefined)
      if (task === undefined || /lim|matrix|cases|\\int|[fyza_]|circ|times|\\%|i\)/.test(task.replace(/\\[a-z]+/g, (c) => (['\\lim', '\\int', '\\circ', '\\times'].includes(c) ? c : '')))) return
      const parts = task.split(REL)
      const { a } = made
      const where = `${item.prompt} ${task} → ${typed(a)}`
      if (a.kind === 'roots' && parts.length === 3 && parts[1] === '=') {
        const [l, r] = [side(parts[0]!), side(parts[2]!)]
        const keys = a.values.map(value)
        for (const k of keys) expect(at(l, k), where).toBeCloseTo(at(r, k), 6)
        const far = Math.max(20, ...keys.map((k) => Math.abs(k) + 5))
        const found = findRoots((x) => at(l, x) - at(r, x), -far, far).filter((x) => Math.abs(at(l, x) - at(r, x)) < 1e-5)
        for (const f of found) expect(keys.some((k) => Math.abs(k - f) < 1e-4), `${where}; also ${f}`).toBe(true)
        equations++
      } else if (a.kind === 'interval' && parts.length === 3) {
        const set = parseIntervalSet(a.value, 'x')
        const [l, r] = [side(parts[0]!), side(parts[2]!)]
        for (let x = -45.137; x < 45; x += 0.731) {
          const [p, q] = [at(l, x), at(r, x)]
          const holds = Number.isFinite(p) && Number.isFinite(q) && (/[<]|le/.test(parts[1]!) ? p <= q : p >= q)
          const inside = set.some((i) => x > i.lo && x < i.hi)
          expect(inside, `${where} at ${x}`).toBe(holds)
        }
        // The ends belong to the set exactly when they satisfy the task.
        for (const i of set) for (const [end, closed] of [[i.lo, i.loClosed], [i.hi, i.hiClosed]] as const) {
          if (!Number.isFinite(end)) continue
          const [p, q] = [at(l, end), at(r, end)]
          const strict = parts[1] === '<' || parts[1] === '>'
          const ok = Number.isFinite(p) && Number.isFinite(q) && (Math.abs(p - q) < 1e-9 ? !strict : /[<]|le/.test(parts[1]!) ? p < q : p > q)
          expect(closed, `${where} end ${end}`).toBe(ok)
        }
        inequalities++
      } else if (a.kind === 'number' && parts.length === 1 && !/^\d+(\{,\}\d+)?(\\pi)?$/.test(task) && !/x/.test(task.replace(/\\[a-z]+/g, ''))) {
        expect(evalSafe(side(task), {}), where).toBeCloseTo(value(a.value), 8)
        computed++
      } else if (a.kind === 'expression' && parts.length === 1) {
        expect(agrees(side(task), parseMath(a.value)).ok, where).toBe(true)
        identities++
      }
    }
  })

  it('covers most rules that state a formula', () => {
    const rules = [equations, inequalities, computed, identities].map((c) => c / DRAWS)
    // The rest are word problems, functions and drawings in words: tied to the original by the first test.
    expect(rules.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(60)
    expect(rules[0]).toBeGreaterThan(20)
    expect(rules[1]).toBeGreaterThanOrEqual(10)
    expect(rules[2]).toBeGreaterThanOrEqual(15)
    expect(rules[3]).toBeGreaterThanOrEqual(11)
  })
})

/* Functions, limits, derivatives and integrals: the key is compared with a numerical calculation. */
describe('keys of new numbers, checked numerically', () => {
  const H = 1e-5
  const fn = (latex: string) => { const n = parseMath(latex); return (x: number) => evalSafe(n, { x, e: Math.E, C: 0 }) }
  const slope = (f: (x: number) => number, x: number) => (f(x + H) - f(x - H)) / (2 * H)
  const near = (a: number, b: number, why: string) => expect(Math.abs(a - b) / Math.max(1, Math.abs(b)), why).toBeLessThan(1e-4)
  const after = (s: string) => s.slice(s.indexOf('=') + 1)
  const POINTS = [0.37, 0.81, 1.43, 1.9]
  type Check = (m: string[], a: MathAnswer, why: string) => void
  const root = (a: MathAnswer) => (a.kind === 'roots' ? a.values.map(value) : [])
  const key = (a: MathAnswer) => (a.kind === 'roots' || a.kind === 'interval' ? NaN : value(a.value))

  const derivative: Check = (m, a, why) => { const [f, g] = [fn(after(m[0]!)), fn(typed(a))]; for (const x of POINTS) near(slope(f, x), g(x), why) }
  const tangent: Check = (m, a, why) => { const [f, g] = [fn(after(m[0]!)), fn(typed(a))]; const x = value(after(m[1]!)); near(f(x), g(x), why); near(slope(f, x), slope(g, x), why) }
  const stationary: Check = (m, a, why) => { const f = fn(after(m[0]!)); for (const r of root(a)) near(slope(f, r), 0, why) }
  const integral: Check = (m, a, why) => { const [f, g] = [fn(m[0]!.replace(/\\int ?/, '').replace('\\,dx', '')), fn(typed(a))]; for (const x of POINTS) near(slope(g, x), f(x), why) }
  const limit: Check = (m, a, why) => {
    const [, to, body] = /^\\lim\\limits_\{x\\to ([^}]*)\}(.*)$/.exec(m[0]!)!
    const f = fn(body!.replace(/\\sin (\d+)x/, '\\sin($1x)'))
    near(to === '+\\infty' ? f(1e7) : (f(Number(to) + 1e-4) + f(Number(to) - 1e-4)) / 2, key(a), why)
  }
  const det = (rows: number[][]): number => rows.length === 1 ? rows[0]![0]! : rows[0]!.reduce((s, x, j) => s + (-1) ** j * x * det(rows.slice(1).map((r) => r.filter((_, k) => k !== j))), 0)
  const determinant: Check = (m, a, why) => near(det(m[0]!.replace(/\\(begin|end)\{vmatrix\}/g, '').split('\\\\').map((r) => r.split('&').map(Number))), key(a), why)
  const system: Check = (m, a, why) => {
    const [e1, e2] = m[0]!.replace(/\\(begin|end)\{cases\}/g, '').split('\\\\').map((q) => q.split('=').map((h) => parseMath(h.replace('xy', 'x\\cdot y'))) as [MathNode, MathNode])
    const holds = (x: number, y: number) => [e1!, e2!].every(([l, r]) => Math.abs(evalSafe(l, { x, y }) - evalSafe(r, { x, y })) < 1e-9)
    const found: [number, number][] = []
    for (let x = -20; x <= 20; x++) for (let y = -200; y <= 200; y++) if (holds(x, y / 2)) found.push([x, y / 2])
    if (a.kind === 'roots') expect(found.map(([x]) => x).sort((p, q) => p - q), why).toEqual(root(a).sort((p, q) => p - q))
    else { expect(found, why).toHaveLength(1); near(found[0]![0] * found[0]![1], key(a), why) }
  }
  const quadraticOf = (m: string[]) => fn(after(m[0]!))

  const CHECKS: Record<string, Check> = {
    'm11m4-t3-1': derivative, 'm11m4-t4-1': derivative, 'm11m4-t4-3': derivative, 'm11m4-t4-4': derivative,
    'm11m4-t2-1': (m, a, w) => near(slope(fn(after(m[0]!)), value(after(m[1]!))), key(a), w),
    'm11m4-t2-2': tangent, 'm11m4-t2-3': tangent, 'm11m4-t2-4': stationary,
    'm11m5-t1-1': stationary, 'm11m5-t1-2': (m, a, w) => { stationary(m, a, w); const f = quadraticOf(m); const r = root(a)[0]!; expect(f(r) > f(r - 0.1) && f(r) > f(r + 0.1), w).toBe(true) },
    'm11m5-t1-3': (m, a, w) => { stationary(m, a, w); const f = quadraticOf(m); const r = root(a)[0]!; expect(f(r) < f(r - 0.1) && f(r) < f(r + 0.1), w).toBe(true) },
    'm11m5-t1-4': (m, a, w) => { const f = quadraticOf(m); const b = Number(/;(\d+)\]/.exec(m[1]!)![1]); near(Math.max(...Array.from({ length: 1001 }, (_, i) => f((i * b) / 1000))), key(a), w) },
    'm11m5-t1-5': (m, a, w) => { const f = quadraticOf(m); const h = parseIntervalSet(typed(a), 'x')[0]!.lo; near(slope(f, h), 0, w); expect(slope(f, h + 0.5), w).toBeGreaterThan(0) },
    'm12m1-t1-1': (m, a, w) => { const [f, g] = [fn(after(m[0]!)), fn(typed(a))]; for (const x of POINTS) near(slope(g, x), f(x), w) },
    'm12m1-t1-4': integral, 'm12m1-t2-1': integral, 'm12m1-t2-2': integral, 'm12m1-t2-3': integral, 'm12m1-t2-4': integral, 'm12m1-t3-1': integral, 'm12m1-t3-2': integral, 'm12m1-t3-3': integral, 'm12m1-t3-4': integral, 'm12m1-t3-5': integral,
    'm12m1-t1-6': (m, a, w) => { const g = fn(typed(a)); const f = fn(after(m[1]!)); const [, p, q] = /F\((-?\d+)\)=(-?\d+)/.exec(m[2]!)!; near(g(Number(p)), Number(q), w); for (const x of POINTS) near(slope(g, x), f(x), w) },
    'm11m2-t4-1': limit, 'm11m2-t4-2': limit, 'm11m2-t4-3': limit, 'm11m2-t4-4': limit, 'm11m2-t4-5': limit,
    'm11m7-t2-1': determinant, 'm11m7-t2-2': determinant, 'm11m7-t2-3': determinant,
    'm11m7-t2-4': (m, a, w) => { for (const r of root(a)) near(det(m[1]!.replace(/\\(begin|end)\{pmatrix\}/g, '').split('\\\\').map((q) => q.split('&').map((c) => (c === 'x' ? r : Number(c))))), 0, w) },
    'm9m4-t4-1': system, 'm9m4-t4-2': system, 'm9m4-t4-4': system, 'm9m4-t4-5': system,
    'm9m2-t1-2': (m, a, w) => near(fn(m[0]!)(Number(after(m[1]!))), key(a), w),
    'm9m2-t1-4': (m, a, w) => near(fn(m[1]!)(root(a)[0]!), 0, w),
    'm9m2-t1-5': (m, a, w) => near(fn(m[1]!)(root(a)[0]!), 0, w),
    'm9m3-t1-1': (m, a, w) => near(quadraticOf(m)(Number(/\((-?\d+)\)/.exec(m[1]!)![1])), key(a), w),
    'm9m3-t1-2': (m, a, w) => near(quadraticOf(m)(root(a)[0]!), Number(m[2]), w),
    'm9m3-t2-1': (m, a, w) => near(quadraticOf(m)(root(a)[0]!), 0, w),
    'm9m3-t2-2': (m, a, w) => { const x = parseIntervalSet(typed(a), 'x')[0]!.lo; near(quadraticOf(m)(x), 0, w); expect(quadraticOf(m)(x + 1), w).toBeGreaterThan(0) },
    'm9m3-t3-1': (m, a, w) => near(slope(quadraticOf(m), key(a)), 0, w),
    'm10m7-t2-8': (m, a, w) => near(slope(quadraticOf(m), key(a)), 0, w),
    'm9m3-t3-2': (m, a, w) => near(Math.min(...Array.from({ length: 4001 }, (_, i) => quadraticOf(m)(-20 + i / 100))), key(a), w),
    'm9m3-t3-4': (m, a, w) => { for (const r of root(a)) near(quadraticOf(m)(r), 0, w) },
    'm9m3-t4-5': (m, a, w) => { for (const r of root(a)) near(fn(m[1]!.split('=')[0]!)(r), fn(m[1]!.split('=')[1]!)(r), w) },
    'm9m5-t1-4': (m, a, w) => { const [l, r] = m[0]!.split('<').map(fn) as [(x: number) => number, (x: number) => number]; expect([l(key(a)) < r(key(a)), l(key(a) + 1) < r(key(a) + 1)], w).toEqual([true, false]) },
    'm9m5-t1-5': (m, a, w) => { const [l, r] = m[0]!.split('<').map(fn) as [(x: number) => number, (x: number) => number]; const first = Array.from({ length: 60 }, (_, i) => i + 1).find((x) => l(x) < r(x)); expect(key(a), w).toBe(first) },
  }

  it.each(Object.keys(CHECKS))('%s', (id) => {
    for (const made of drawsOf(id).slice(0, 25)) CHECKS[id]!(made.m!, made.a, `${id}: ${made.m!.join(' | ')} → ${typed(made.a)}`)
  })
})

/*
 * Some drawings are built with the formula of the answer, so measuring the answer is not enough:
 * here the property named in the task is measured instead.
 */
describe('drawings with new numbers have the property the task names', () => {
  type Fig = NonNullable<Made['figure']>
  const d = (f: Fig, seg: string) => lengthOf(f, seg)
  const zero = (x: number, why: string) => expect(Math.abs(x), why).toBeLessThan(1e-6)
  const onCircle = (f: Fig, letters: string) => { const c = f.circles![0]!; for (const l of letters) zero(dist(f.points[l]!, c.center) - c.r, `${l} on the circle`) }
  /** Distance from a point to the line through two letters. */
  const toLine = (f: Fig, [x, y]: readonly [number, number], seg: string) => { const [p, q] = [f.points[seg[0]!]!, f.points[seg[1]!]!]; return Math.abs((q[0] - p[0]) * (p[1] - y) - (p[0] - x) * (q[1] - p[1])) / dist(p, q) }
  const between = (f: Fig, p: string, seg: string) => zero(dist(f.points[seg[0]!]!, f.points[p]!) + dist(f.points[p]!, f.points[seg[1]!]!) - d(f, seg), `${p} on ${seg}`)
  const parallelTo = (f: Fig, a: string, b: string) => { const v = (s: string) => [f.points[s[1]!]![0] - f.points[s[0]!]![0], f.points[s[1]!]![1] - f.points[s[0]!]![1]] as const; const [p, q] = [v(a), v(b)]; zero(p[0] * q[1] - p[1] * q[0], `${a} ∥ ${b}`) }
  const equalAngles = (f: Fig, a: string, b: string) => zero(angleAt(f, a) - angleAt(f, b), `${a} = ${b}`)
  const cut = (f: Fig) => { between(f, 'M', 'AB'); between(f, 'N', 'BC'); parallelTo(f, 'MN', 'AC') }

  const PROPERTIES: Record<string, (f: Fig, made: Made) => void> = {
    'm10m4-t1-3': (f) => { parallelTo(f, 'AB', 'CD'); between(f, 'E', 'AB'); between(f, 'F', 'CD'); between(f, 'E', 'MN'); between(f, 'F', 'MN') },
    'm10m4-t1-4': (f) => { parallelTo(f, 'AB', 'CD'); between(f, 'E', 'AB'); between(f, 'F', 'CD'); between(f, 'E', 'MN'); between(f, 'F', 'MN') },
    'm10m4-t1-5': (f) => between(f, 'C', 'AD'),
    'm10m4-t1-6': (f, { m }) => { equalAngles(f, 'AOB', 'BOC'); zero(angleAt(f, 'DOC') - Number(/=(\d+)/.exec(m![5]!)![1]), 'DOC'); zero(angleAt(f, 'AOD') + angleAt(f, 'DOB') - angleAt(f, 'AOB'), 'OD inside AOB') },
    'm10m4-t2-1': (f) => onCircle(f, 'ABC'), 'm10m4-t2-2': (f) => onCircle(f, 'ABCD'),
    'm10m4-t2-3': (f) => { onCircle(f, 'ABC'); between(f, 'O', 'AC') },
    'm10m4-t2-4': (f) => { onCircle(f, 'AC'); for (const s of ['BA', 'BC']) zero(toLine(f, f.circles![0]!.center, s) - f.circles![0]!.r, `${s} touches`) },
    'm10m4-t2-5': (f) => { onCircle(f, 'AC'); for (const s of ['BA', 'BC']) zero(toLine(f, f.circles![0]!.center, s) - f.circles![0]!.r, `${s} touches`) },
    'm10m4-t2-6': (f) => { onCircle(f, 'ABCD'); between(f, 'E', 'AC'); between(f, 'E', 'BD') },
    'm10m4-t2-7': (f, { a }) => zero(d(f, 'OP') - value(typed(a)), 'the distance between the centres'),
    'm10m4-t3-1': (f, { w }) => zero(d(f, 'AB') + d(f, 'BC') + d(f, 'CA') - w![0]!, 'perimeter'),
    'm10m4-t3-3': (f) => { between(f, 'O', 'AB'); between(f, 'O', 'CD') },
    'm10m4-t3-4': (f, { w }) => { zero(d(f, 'AB') + d(f, 'BC') + d(f, 'CA') - w![0]!, 'perimeter'); zero(d(f, 'BC') - d(f, 'AB') - w![1]!, 'shorter by'); between(f, 'D', 'AB') },
    'm10m4-t3-5': (f, { m, w }) => { const r = m![0]!.split(':').map(Number); const k = d(f, 'AB') / r[2]!; zero(d(f, 'AB') + d(f, 'BC') + d(f, 'CA') - w![0]!, 'perimeter'); expect([d(f, 'BC') / k, d(f, 'CA') / k].map((x) => Number(x.toFixed(6)))).toEqual([r[0], r[1]]) },
    'm10m4-t4-1': cut, 'm10m4-t4-2': (f, { m }) => { cut(f); zero(d(f, 'AB') - Number(/=(\d+)/.exec(m![4]!)![1]), 'AB') }, 'm10m4-t5-5': cut,
    'm10m4-t4-3': (f) => { parallelTo(f, 'BC', 'AD'); between(f, 'B', 'AE'); between(f, 'C', 'DE') },
    'm10m4-t4-4': (f, { m }) => {
      const num = (i: number) => Number(/=(\d+)/.exec(m![i]!)![1])
      zero(d(f, 'AD') - num(1), 'AD'); zero(d(f, 'BC') - num(2), 'BC'); between(f, 'D', 'BC')
      for (const s of ['KM', 'MN', 'LN']) zero(d(f, 'KL') - d(f, s), `KL = ${s}`)
      zero(angleAt(f, 'KMN') - 90, 'KMN'); between(f, 'K', 'AB'); between(f, 'L', 'AC'); between(f, 'M', 'BC'); between(f, 'N', 'BC')
    },
    'm10m4-t5-1': (f) => { zero(d(f, 'BM') - d(f, 'MC'), 'M'); zero(d(f, 'AN') - d(f, 'NB'), 'N'); between(f, 'M', 'BC'); between(f, 'N', 'AB') },
    'm10m4-t5-2': (f, { m }) => { zero(d(f, 'CM') - Number(/=(\d+)/.exec(m![2]!)![1]), 'CM'); between(f, 'G', 'CM'); between(f, 'G', 'AN') },
    'm10m4-t5-3': (f, { w }) => { expect(['AB', 'BC', 'CA'].map((s) => Number(d(f, s).toFixed(6)))).toEqual(w); for (const [p, s] of [['M', 'AB'], ['N', 'BC'], ['P', 'CA']] as const) { between(f, p, s); zero(2 * d(f, s[0]! + p) - d(f, s), p) } },
    'm10m4-t5-4': (f) => { between(f, 'K', 'AC'); equalAngles(f, 'ABK', 'KBC') },
    'm10m4-t5-6': (f) => { parallelTo(f, 'MN', 'AB'); between(f, 'G', 'MN'); between(f, 'G', 'CK'); zero(d(f, 'AK') - d(f, 'KB'), 'K') },
    'm10m4-t5-7': (f) => { between(f, 'M', 'AB'); zero(d(f, 'AM') - d(f, 'MB'), 'M') },
    'm10m4-t6-1': (f) => between(f, 'D', 'AB'), 'm10m4-t6-2': (f) => between(f, 'D', 'AB'),
    'm10m4-t6-3': (f) => { for (const s of ['AB', 'BC', 'CA']) zero(toLine(f, f.circles![0]!.center, s) - f.circles![0]!.r, `${s} touches`) },
    'm10m4-t6-4': (f) => onCircle(f, 'ABC'),
    'm10m4-t6-7': (f) => { for (const s of ['AB', 'BC', 'CA']) zero(toLine(f, f.circles![0]!.center, s) - f.circles![0]!.r, `${s} touches`); zero(d(f, 'AB') - d(f, 'BC'), 'sides'); zero(d(f, 'AB') - d(f, 'CA'), 'sides') },
  }
  // Tasks whose labels already say everything: two angles, a side and an angle, two sides and an angle.
  const LABELS_SUFFICE = ['m10m4-t1-1', 'm10m4-t1-2', 'm10m4-t3-2', 'm10m4-t6-5', 'm10m4-t6-6']

  it('no rule with a drawing is left out', () => {
    const withDrawing = Object.keys(mathVariants).filter((id) => byId.get(id)!.figure).sort()
    expect([...Object.keys(PROPERTIES), ...LABELS_SUFFICE].sort()).toEqual(withDrawing)
  })
  it.each(Object.keys(PROPERTIES))('%s', (id) => {
    const rule = mathVariants[id]!
    for (const made of [rule.make(...rule.base), ...drawsOf(id)]) PROPERTIES[id]!(made.figure!, made)
  })
  it('similar triangles and shadows in words', () => {
    for (const { m, w, a } of drawsOf('m10m4-t4-5')) { const r = m![0]!.split(':').map(Number); expect(value(typed(a)) / w![0]!).toBeCloseTo(r[0]! / (r[0]! + r[1]! + r[2]!), 9) }
    for (const { w, a } of drawsOf('m10m4-t4-6')) expect(value(typed(a)) / w![0]!).toBeCloseTo(w![2]! / w![1]!, 9)
  })
})

describe('withNewNumbers', () => {
  it('never repeats the printed numbers and works in every language of the item', () => {
    for (const id of Object.keys(mathVariants)) {
      const item = byId.get(id)!
      const shown = (i: QuickItem) => i.prompt + (i.type === 'mathSteps' ? i.start : '')
      for (const lang of ['ru', 'ro', 'en'] as const) {
        if (lang !== 'ru' && !itemTranslation(id, lang)) continue
        const local = localizeItem(item, lang)
        const v = withNewNumbers(local, lcg(5))
        expect(shown(v), id).not.toBe(shown(local))
        expect(v.lang).toBe(lang)
        const words = (p: string) => p.replace(/\$[^$]*\$|\d+([.,]\d+)?/g, '#')
        expect(words(v.prompt)).toBe(words(local.prompt))
        // The printed numbers, put into a translation, give that translation.
        expect(applyMade(local, mathVariants[id]!.make(...mathVariants[id]!.base)).prompt).toBe(local.prompt)
        if (v.figure) expectDrawingFits(v)
      }
    }
  })
  it('leaves an item without a rule as it is', () => {
    const plain = itemBank.find((i) => i.subjectId === 'history')!
    expect(withNewNumbers(plain)).toBe(plain)
  })
})
