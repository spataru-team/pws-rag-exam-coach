import { type MathNode, argsOf, headOf, unwrap } from './parse'
import { type Env, evalSafe, freeSymbols, headsOf, sizeOf } from './evaluate'

/**
 * Comparisons the grader needs, all numeric and deterministic:
 *  - expression equivalence by sampling at fixed pseudo-random points;
 *  - "equal up to a constant" (antiderivatives);
 *  - solution sets of one-variable equations (root finding on a window);
 *  - the form of an answer (is it actually simplified, or just the task re-typed?).
 *
 * Sampling is not a proof, but with ~60 points over three ranges and a tight tolerance a wrong
 * answer that agrees everywhere is practically impossible for school expressions, and the method
 * has no blind spots for forms a CAS would need rules for (|x|, roots of negatives, logs).
 */

const REL_TOL = 1e-7

export function close(a: number, b: number, tol = REL_TOL): boolean {
  if (a === b) return true
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b))
}

/** Deterministic PRNG (mulberry32) so a verdict never changes between runs. */
function rng(seed: number): () => number {
  let t = seed >>> 0
  return () => {
    t = (t + 0x6d2b79f5) >>> 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

/** Sample points: small positive, mixed-sign and larger positive values for every variable. */
export function samplePoints(vars: string[], count = 60): Env[] {
  const r = rng(20270114)
  const ranges: [number, number][] = [[0.05, 3], [-6, 6], [0.5, 12]]
  const pts: Env[] = []
  for (let i = 0; i < count; i++) {
    const env: Env = {}
    const [lo, hi] = ranges[i % ranges.length]!
    for (const v of vars) env[v] = lo + (hi - lo) * r()
    pts.push(env)
  }
  return pts
}

export interface AgreeResult {
  ok: boolean
  /** Points where the reference is defined. Too few = cannot decide. */
  defined: number
}

/**
 * The candidate agrees with the reference wherever the reference is defined. The candidate may be
 * defined on a larger set (x + 3 for (x² − 9)/(x − 3)), never on a smaller one (2 ln x for ln x²).
 * `upToConstant`: the difference must be the same constant at every point (antiderivatives).
 */
export function agrees(reference: MathNode, candidate: MathNode, opts: { upToConstant?: boolean; bind?: Env } = {}): AgreeResult {
  const vars = [...new Set([...freeSymbols(reference), ...freeSymbols(candidate)])].filter((v) => !(opts.bind && v in opts.bind))
  const pts = samplePoints(vars)
  let defined = 0
  let missing = 0
  let offset: number | undefined
  for (const p of pts) {
    const env = { ...p, ...opts.bind }
    const r = evalSafe(reference, env)
    if (!Number.isFinite(r)) continue
    defined++
    const c = evalSafe(candidate, env)
    if (!Number.isFinite(c)) {
      missing++
      continue
    }
    if (opts.upToConstant) {
      const d = c - r
      if (offset === undefined) offset = d
      else if (!close(d, offset, 1e-6)) return { ok: false, defined }
    } else if (!close(r, c)) return { ok: false, defined }
  }
  // One stray point (a pole the sample happened to hit) is tolerated; a real domain loss is not.
  return { ok: defined >= 6 && missing <= 1, defined }
}

/* ------------------------------------------------------------------ form */

const ARITH = new Set(['Add', 'Subtract', 'Negate', 'Multiply', 'InvisibleOperator', 'Divide', 'Rational', 'Delimiter', 'Sequence'])

type NumberForm = { kind: 'integer'; value: number } | { kind: 'fraction'; p: number; q: number } | { kind: 'decimal'; value: number } | { kind: 'other' }

function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a
}

/** Classifies a constant expression's written form. */
export function numberForm(n: MathNode): NumberForm {
  n = unwrap(n)
  let sign = 1
  while (headOf(n) === 'Negate') {
    sign = -sign
    n = unwrap(argsOf(n)[0]!)
  }
  if (typeof n === 'number') return Number.isInteger(n) ? { kind: 'integer', value: sign * n } : { kind: 'decimal', value: sign * n }
  const h = headOf(n)
  if (h === 'Divide' || h === 'Rational') {
    const [p, q] = argsOf(n).map(unwrap)
    let s2 = sign
    let pp = p
    while (headOf(pp!) === 'Negate') {
      s2 = -s2
      pp = unwrap(argsOf(pp!)[0]!)
    }
    if (typeof pp === 'number' && typeof q === 'number' && Number.isInteger(pp) && Number.isInteger(q) && q !== 0) {
      return { kind: 'fraction', p: s2 * pp, q }
    }
  }
  return { kind: 'other' }
}

function radicands(n: MathNode, out: number[] = []): number[] {
  if (Array.isArray(n)) {
    const h = headOf(n)
    if ((h === 'Sqrt' || h === 'Root') && freeSymbols(argsOf(n)[0]!).size === 0) out.push(evalSafe(argsOf(n)[0]!, {}))
    for (const x of argsOf(n)) radicands(x, out)
  }
  return out
}

export type FormVerdict = 'ok' | 'notSimplified'

/**
 * Is a constant answer written in final form, judged against the reference answer's form?
 *  - integer reference → an integer (or an exact decimal);
 *  - fraction → a reduced fraction or an exact decimal;
 *  - anything else (roots, logs, π) → no operation the reference does not use, every radicand
 *    one the reference uses (√12 is not final when the key says 2√3), and not much longer.
 */
export function numberFormOk(student: MathNode, reference: MathNode): FormVerdict {
  const ref = numberForm(reference)
  const st = numberForm(student)
  if (ref.kind === 'integer') return st.kind === 'integer' || st.kind === 'decimal' ? 'ok' : 'notSimplified'
  if (ref.kind === 'fraction') {
    if (st.kind === 'decimal' || st.kind === 'integer') return 'ok'
    if (st.kind === 'fraction') return gcd(st.p, st.q) === 1 && st.q > 0 ? 'ok' : 'notSimplified'
    return 'notSimplified'
  }
  if (ref.kind === 'decimal') return st.kind === 'other' ? 'notSimplified' : 'ok'
  if (!expressionFormOk(student, reference, 'simplified') || !radicandsOk(student, reference)) return 'notSimplified'
  // Final form has no irrationality in a denominator unless the key itself keeps one.
  if (radicalInDenominator(student) && !radicalInDenominator(reference)) return 'notSimplified'
  return 'ok'
}

const hasRadical = (n: MathNode): boolean => headsOf(n).has('Sqrt') || headsOf(n).has('Root')

/** A division whose denominator contains a root. */
export function radicalInDenominator(n: MathNode): boolean {
  if (!Array.isArray(n)) return false
  const h = headOf(n)
  if ((h === 'Divide' || h === 'Rational') && hasRadical(argsOf(n)[1]!)) return true
  return argsOf(n).some(radicalInDenominator)
}

function radicandsOk(student: MathNode, reference: MathNode): boolean {
  const allowed = radicands(reference)
  return radicands(student).every((r) => allowed.some((a) => close(a, r)))
}

/**
 * Form of a non-constant answer:
 *  - 'simplified': only operations the reference uses, at most ~1.5× its size;
 *  - 'factored': a product of at least two non-constant factors, or a power of a sum.
 */
export function expressionFormOk(student: MathNode, reference: MathNode, form: 'any' | 'simplified' | 'factored'): boolean {
  if (form === 'any') return true
  if (form === 'factored') return isFactored(student)
  const allowed = new Set([...ARITH, ...headsOf(reference)])
  for (const h of headsOf(student)) if (!allowed.has(h)) return false
  return sizeOf(student) <= Math.ceil(sizeOf(reference) * 1.5) + 2
}

function isFactored(n: MathNode): boolean {
  n = unwrap(n)
  while (headOf(n) === 'Negate') n = unwrap(argsOf(n)[0]!)
  const h = headOf(n)
  if (h === 'Multiply' || h === 'InvisibleOperator') {
    return argsOf(n).filter((x) => freeSymbols(x).size > 0).length >= 2
  }
  if (h === 'Power') {
    const [base, exp] = argsOf(n).map(unwrap)
    const bh = headOf(base!)
    return typeof exp === 'number' && exp >= 2 && (bh === 'Add' || bh === 'Subtract')
  }
  return false
}

/* ------------------------------------------------------------------ roots */

/** f(x) for x on a grid; roots found by sign change + bisection and by touching minima. */
export function findRoots(f: (x: number) => number, lo: number, hi: number, steps = 4000): number[] {
  const roots: number[] = []
  const add = (x: number) => {
    if (!roots.some((r) => Math.abs(r - x) < 1e-6 * Math.max(1, Math.abs(x)))) roots.push(x)
  }
  const dx = (hi - lo) / steps
  const xs: number[] = []
  const ys: number[] = []
  for (let i = 0; i <= steps; i++) {
    const x = lo + i * dx
    xs.push(x)
    ys.push(f(x))
  }
  const scale = Math.max(1, ...ys.filter(Number.isFinite).map(Math.abs).slice(0, 50))
  for (let i = 0; i <= steps; i++) {
    const y = ys[i]!
    if (!Number.isFinite(y)) continue
    if (y === 0) add(xs[i]!)
    if (i < steps) {
      const y2 = ys[i + 1]!
      if (Number.isFinite(y2) && y * y2 < 0) {
        let a = xs[i]!
        let b = xs[i + 1]!
        let fa = y
        for (let k = 0; k < 80; k++) {
          const m = (a + b) / 2
          const fm = f(m)
          if (!Number.isFinite(fm)) break
          if (fa * fm <= 0) b = m
          else {
            a = m
            fa = fm
          }
        }
        const m = (a + b) / 2
        // A sign change across a pole (1/x) is not a root.
        if (Math.abs(f(m)) < 1e-6 * scale) add(m)
      }
    }
    // Touching root: local minimum of |f| close to zero.
    if (i > 0 && i < steps) {
      const y0 = ys[i - 1]!
      const y2 = ys[i + 1]!
      if (Number.isFinite(y0) && Number.isFinite(y2) && Math.abs(y) <= Math.abs(y0) && Math.abs(y) <= Math.abs(y2) && Math.abs(y) < 1e-2) {
        let a = xs[i - 1]!
        let b = xs[i + 1]!
        for (let k = 0; k < 100; k++) {
          const m1 = a + (b - a) / 3
          const m2 = b - (b - a) / 3
          if (Math.abs(f(m1)) < Math.abs(f(m2))) b = m2
          else a = m1
        }
        const m = (a + b) / 2
        if (Math.abs(f(m)) < 1e-9 * scale) add(m)
      }
    }
  }
  return roots.sort((p, q) => p - q)
}

export function sameNumberSet(a: number[], b: number[]): boolean {
  const ua = dedupe(a)
  const ub = dedupe(b)
  return ua.length === ub.length && ua.every((x) => ub.some((y) => close(x, y, 1e-6)))
}

export function dedupe(xs: number[]): number[] {
  const out: number[] = []
  for (const x of xs) if (!out.some((y) => close(x, y, 1e-9))) out.push(x)
  return out
}
