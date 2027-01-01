import type { GeoFigure, MathAnswer } from '@/types'
import * as draw from './grade10-m4-drawings'

/**
 * New numbers for mathematics items, so that a repeated check asks for a solution, not for a memory.
 *
 * Only the formulas of an item change; the words around them stay, so one rule serves every
 * interface language (the $…$ parts are the same in all of them). Each rule holds:
 *   base — the parameters of the item as printed in the bank: `make(...base)` must give exactly that
 *          item and its key (variants.test.ts), which ties the rule to the reviewed original;
 *   draw — random parameters; the numbers are chosen so that answers stay as simple as the original;
 *   make — the $…$ parts of the prompt in order (`m`), or the first line of a worked solution
 *          (`start`), the plain numbers between the formulas (`w`), the drawing (`figure`) and the key
 *          (`a`). What is left out stays as printed.
 * Items that have no rule (definitions, multiple choice) are repeated as they are.
 */
export interface Made { m?: string[]; w?: number[]; start?: string; figure?: GeoFigure; a: MathAnswer }
export interface Rng { int: (lo: number, hi: number) => number; nz: (lo: number, hi: number) => number; pick: <T>(xs: readonly T[]) => T }
export interface VariantRule { base: number[]; draw: (r: Rng) => number[]; make: (...p: number[]) => Made }

/* ---- writing numbers and formulas ---- */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))
const lcm = (a: number, b: number) => (a * b) / gcd(a, b)
/** A reduced fraction. */
const fr = (p: number, q: number): string => {
  const g = gcd(p, q) * Math.sign(q)
  const [a, b] = [p / g, q / g]
  return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`
}
/** A decimal as the textbooks print it (comma). */
const dec = (x: number) => String(Number(x.toFixed(4))).replace('.', '{,}')
/** The same number for a key. */
const keyDec = (x: number) => String(Number(x.toFixed(4)))
/** "+3", "-3", "" for 0. */
const sg = (n: number) => (n === 0 ? '' : n > 0 ? `+${n}` : `${n}`)
/** Coefficient before a letter: 1 → "", -1 → "-". */
const co = (n: number) => (n === 1 ? '' : n === -1 ? '-' : `${n}`)
/** The next term "+5x", "-x", "" for 0. */
const term = (n: number, x: string) => (n === 0 ? '' : `${n > 0 ? '+' : ''}${co(n)}${x}`)
const quad = (a: number, b: number, c: number) => `${co(a)}x^2${term(b, 'x')}${sg(c)}`
/** Coefficient before π. */
const pi = (p: number, q = 1) => `${p === q ? '' : fr(p, q)}\\pi`

const n = (v: number | string): MathAnswer => ({ kind: 'number', value: String(v) })
const roots = (...v: (number | string)[]): MathAnswer => ({ kind: 'roots', values: v.map(String) })
const iv = (value: string): MathAnswer => ({ kind: 'interval', value })
const ex = (value: string, form: 'any' | 'simplified' | 'factored' = 'any'): MathAnswer => ({ kind: 'expression', value, form })
const anti = (value: string): MathAnswer => ({ kind: 'antiderivative', value })
const sys = (a: string, b: string) => `\\begin{cases}${a}\\\\${b}\\end{cases}`

const rule = (base: number[], draw: VariantRule['draw'], make: VariantRule['make']): VariantRule => ({ base, draw, make })
/** Draws again until the numbers fit. */
const until = (draw: (r: Rng) => number[], ok: (...p: number[]) => boolean) => (r: Rng) => {
  for (;;) {
    const p = draw(r)
    if (ok(...p)) return p
  }
}
const two = (r: Rng, lo: number, hi: number): number[] => {
  const a = r.nz(lo, hi)
  let b = r.nz(lo, hi)
  while (Math.abs(b) === Math.abs(a)) b = r.nz(lo, hi)
  return [Math.min(a, b), Math.max(a, b)]
}

/* ---- numbers that fit together ---- */

const PYTHAGORAS = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]] as const
const triple = (r: Rng) => [...r.pick(PYTHAGORAS)]
const HERON = [[13, 14, 15], [5, 5, 6], [10, 13, 13], [9, 10, 17], [7, 15, 20], [13, 20, 21], [10, 17, 21], [5, 5, 8], [11, 13, 20], [12, 17, 25]] as const
const DIAGONALS = [[2, 3, 6, 7], [1, 2, 2, 3], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15]] as const
const ROOTFREE = [2, 3, 5, 6, 7] as const

/** ax − b = cx + d with the root x (d follows). */
const linear = (a: number, c: number, x: number, b: number): Made => ({ m: [`${co(a)}x${sg(-b)}=${co(c)}x${sg((a - c) * x - b)}`], a: roots(x) })
const drawLinear = until((r) => [r.int(3, 9), r.int(2, 6), r.nz(-6, 9), r.int(1, 12)], (a, c, x, b) => a > c && (a - c) * x !== b)

/** k√r. */
const surd = (k: number, r: number) => `${co(k)}\\sqrt{${r}}`
const ang = (name: string, v: number) => `\\angle ${name}=${v}°`
const eqs = (name: string, v: number) => `${name}=${dec(v)}`
const whole = (x: number) => Math.abs(x - Math.round(x)) < 1e-9
/** Side lengths that make a triangle with no needle-like angle. */
const calm = (...t: number[]) => { const [a, b, c] = t.sort((x, y) => x - y) as [number, number, number]; return a + b > 1.15 * c && a > 0.3 * c }
const LEGS = [[3, 4], [6, 8], [5, 12], [9, 12], [8, 15], [12, 16], [10, 24], [15, 20], [20, 21], [16, 30], [18, 24], [24, 32]] as const
/** Half of the base, height and equal side of an isosceles triangle with a whole height. */
const ISOSCELES = [[5, 12, 13], [8, 15, 17], [10, 24, 26], [16, 30, 34], [7, 24, 25], [20, 48, 52], [24, 45, 51], [15, 36, 39]] as const
/** AB, AC, ∠A and BC by the cosine rule. */
const COSINES = [[8, 5, 60, 7], [5, 8, 60, 7], [8, 3, 60, 7], [15, 7, 60, 13], [15, 8, 60, 13], [16, 10, 60, 14], [16, 6, 60, 14], [24, 15, 60, 21], [21, 16, 60, 19], [5, 3, 120, 7], [8, 7, 120, 13], [10, 6, 120, 14], [7, 8, 120, 13]] as const
/** ∠A, ∠B, BC = step·k and AC = k√root by the sine rule. */
const SINES = [[45, 60, 2, 6], [60, 45, 3, 6], [30, 45, 1, 2], [45, 30, 2, 2], [120, 30, 3, 3], [30, 120, 1, 3]] as const
const abc = ['ABC']

export const mathVariants: Record<string, VariantRule> = {
  /* ================= grade 9 ================= */
  'm9m1-t1-2': rule([9, 4], (r) => { const b = r.int(2, 8); return [b + r.int(1, 9), b] }, (a, b) => ({ m: [`|-${a}|-|${b}|`], a: n(a - b) })),
  'm9m1-t1-3': rule([6], (r) => [r.int(2, 15)], (a) => ({ m: [`|x|=${a}`], a: roots(-a, a) })),
  'm9m1-t2-1': rule([3, 5, 2, 4], (r) => [r.int(2, 7), r.int(2, 8), r.int(2, 5), r.int(2, 6)], (b, k, c, d) => ({ m: [`(-${b * k}):(-${b})+${c}\\cdot(-${d})`], a: n(k - c * d) })),
  'm9m1-t2-2': rule([3, 4, 5, 6], until((r) => { const [q, s] = r.pick([[4, 6], [6, 4], [6, 9], [8, 6], [10, 4], [12, 8], [3, 4], [5, 3], [9, 12]]); return [r.int(1, q - 1), q, r.int(1, s - 1), s] }, (p, q, u, s) => gcd(p, q) === 1 && gcd(u, s) === 1 && p * s !== u * q),
    (p, q, u, s) => ({ m: [`\\frac{${p}}{${q}}-\\frac{${u}}{${s}}`], a: n(fr(p * s - u * q, q * s)) })),
  'm9m1-t2-3': rule([2, 3, 1, 6, 2], until((r) => { const [q, s] = r.pick([[3, 6], [2, 6], [4, 12], [3, 4], [2, 5], [6, 4], [8, 4], [5, 10]]); return [r.int(1, q - 1), q, r.int(1, s - 1), s, r.int(2, 4)] },
    (p, q, u, s, k) => { const [t, d] = [p * s + u * q, q * s * k]; return gcd(p, q) === 1 && gcd(u, s) === 1 && d / gcd(t, d) > 1 && d / gcd(t, d) <= 40 }),
    (p, q, u, s, k) => ({ m: [`\\left(\\frac{${p}}{${q}}+\\frac{${u}}{${s}}\\right):${fr(p * s + u * q, q * s * k)}`], a: n(k) })),
  'm9m1-t2-5': rule([12, 21], until((r) => [2 * r.int(6, 16), r.int(11, 35)], (a, c) => a / 2 !== c && a % 10 !== 0 && c % 10 !== 0), (a, c) => ({ m: [`${dec(a / 10)}\\cdot 0{,}5-${dec(c / 10)}`], a: n(keyDec(a / 20 - c / 10)) })),
  'm9m1-t3-1': rule([2, 3], until((r) => [r.int(2, 7), r.int(3, 9)], (a, b) => a < b && gcd(a, b) === 1), (a, b) => ({ m: [`\\left(\\frac{${a}}{${b}}\\right)^{-2}`], a: n(fr(b * b, a * a)) })),
  'm9m1-t3-2': rule([3, 2], (r) => [r.pick(ROOTFREE), r.int(2, 4)], (k, s) => ({ m: [`\\sqrt{${k * s * s}}\\cdot\\sqrt{${k}}`], a: n(k * s) })),
  'm9m1-t3-3': rule([2, 5, 3, 1], until((r) => [r.pick([2, 3, 5]), r.int(3, 8), r.int(2, 6), r.int(1, 3)], (b, p, q, s) => { const k = p - q + s; return k >= 1 && k <= (b === 2 ? 5 : b === 3 ? 4 : 3) }),
    (b, p, q, s) => ({ m: [`\\frac{${b}^${p}\\cdot ${b}^{-${q}}}{${b}^{-${s}}}`], a: n(b ** (p - q + s)) })),
  'm9m1-t3-5': rule([2, 5], (r) => [r.int(2, 6), r.pick(ROOTFREE)], (k, q) => ({ m: [`\\left(\\frac{${k * q}}{\\sqrt{${q}}}-\\sqrt{${q}}\\right)\\cdot\\sqrt{${q}}`], a: n(k * q - q) })),

  'm9m2-t1-1': rule([2, 5], until((r) => [r.nz(-9, 9), r.nz(-9, 9)], (a, b) => a !== -b), (a, b) => ({ m: ['x', `\\frac{x${sg(a)}}{x${sg(-b)}}`], a: roots(b) })),
  'm9m2-t1-2': rule([1, 3, 2], until((r) => [r.int(1, 4), r.int(1, 7), r.int(2, 6)], (a, _b, c) => a !== c), (a, b, c) => ({ m: [`\\frac{x^2-${a * a}}{x+${b}}`, `x=${c}`], a: n(fr(c * c - a * a, c + b)) })),
  'm9m2-t1-3': rule([7, 3], (r) => [r.int(2, 12), r.int(2, 10)], (k, a) => ({ m: ['x', `\\frac{${k}}{x^2-${a * a}}`], a: roots(-a, a) })),
  'm9m2-t1-4': rule([4, 1], until((r) => [r.nz(-9, 9), r.nz(-9, 9)], (a, b) => a !== -b), (a, b) => ({ m: ['x', `\\frac{x${sg(-a)}}{x${sg(b)}}`], a: roots(a) })),
  'm9m2-t1-5': rule([2], (r) => [r.int(2, 11)], (a) => ({ m: ['x', `\\frac{x^2-${a * a}}{x-${a}}`], a: roots(-a) })),
  'm9m2-t2-1': rule([5], (r) => [r.int(2, 12)], (a) => ({ m: [`\\frac{x^2-${a * a}}{x+${a}}`], a: ex(`x-${a}`, 'simplified') })),
  'm9m2-t2-2': rule([4, 3, 2], until((r) => [r.int(2, 6), r.int(2, 7), r.int(2, 7)], (_k, p, q) => gcd(p, q) === 1), (k, p, q) => ({ m: [`\\frac{${k * p}x^3y}{${k * q}xy^2}`], a: ex(`\\frac{${p}x^2}{${q}y}`, 'simplified') })),
  'm9m2-t2-4': rule([3], (r) => [r.int(2, 10)], (a) => ({ m: [`\\frac{x^2-${2 * a}x+${a * a}}{x^2-${a * a}}`], a: ex(`\\frac{x-${a}}{x+${a}}`, 'simplified') })),
  'm9m2-t2-5': rule([2, 3], until((r) => [r.int(1, 7), r.int(1, 8)], (a, b) => a !== b), (a, b) => ({ m: [`\\frac{x^2-${a + b}x+${a * b}}{x-${a}}`], a: ex(`x-${b}`, 'simplified') })),
  'm9m2-t3-1': rule([2, 3], (r) => [r.int(2, 9), r.int(2, 9)], (a, b) => ({ m: [`\\frac{${a}}{x}+\\frac{${b}}{x}`], a: ex(`\\frac{${a + b}}{x}`, 'simplified') })),
  'm9m2-t3-2': rule([1, 4, 2], (r) => [r.int(1, 9), r.int(2, 6), r.int(2, 5)], (a, b, k) => ({ m: [`\\frac{x+${a}}{${b}}\\cdot\\frac{${b * k}}{x+${a}}`], a: ex(`${k}`, 'simplified') })),
  'm9m2-t3-3': rule([3, 2], (r) => [r.int(2, 7), r.int(2, 6)], (a, k) => ({ m: [`\\frac{x^2}{${a * k}}:\\frac{x}{${a}}`], a: ex(`\\frac{x}{${k}}`, 'simplified') })),
  'm9m2-t3-4': rule([1], (r) => [r.int(2, 9)], (a) => ({ m: [`\\frac{1}{x-${a}}-\\frac{1}{x+${a}}`], a: ex(`\\frac{${2 * a}}{x^2-${a * a}}`, 'simplified') })),
  'm9m2-t4-1': rule([3], (r) => [r.int(2, 11)], (a) => ({ m: [`(x+${a})^2-${2 * a}x`], a: ex(`x^2+${a * a}`, 'simplified') })),
  'm9m2-t4-2': rule([7], (r) => [r.int(2, 12)], (a) => ({ m: [`x^2-${a * a}`], a: ex(`(x-${a})(x+${a})`, 'factored') })),
  'm9m2-t4-3': rule([2], (r) => [r.int(3, 11)], (a) => ({ m: [`(x-${a})(x+${a})-x^2`], a: ex(`${-a * a}`, 'simplified') })),

  'm9m3-t1-1': rule([3, 2], (r) => [r.int(2, 7), r.int(1, 5)], (b, c) => ({ m: [`f(x)=x^2-${b}x`, `f(-${c})`], a: n(c * c + b * c) })),
  'm9m3-t1-2': rule([4, 7, 3], until((r) => [r.int(2, 8), r.int(1, 12), r.int(-3, 7)], (a, b, x) => x !== 0 && a * x !== b), (a, b, x) => ({ m: [`f(x)=${a}x-${b}`, 'x', `${a * x - b}`], a: roots(x) })),
  'm9m3-t1-4': rule([3], (r) => [r.nz(-9, 9)], (a) => ({ m: [`f(x)=\\sqrt{x${sg(-a)}}`], a: iv(`[${a};+\\infty)`) })),
  'm9m3-t1-5': rule([2, 3, 2], until((r) => [r.nz(-5, 6), r.int(2, 6), r.nz(-4, 6)], (b, x, a) => a !== 1 && a * x + b !== 0), (b, x, a) => ({ m: [`f(x)=ax${sg(b)}`, `(${x};${a * x + b})`, 'a'], a: n(a) })),
  'm9m3-t2-1': rule([3, -4], (r) => [r.int(2, 9), r.nz(-9, 9)], (a, x) => ({ m: [`f(x)=${a}x${sg(-a * x)}`], a: roots(x) })),
  'm9m3-t2-2': rule([2, 3], (r) => [r.int(2, 9), r.nz(-8, 9)], (a, x) => ({ m: [`f(x)=${a}x${sg(-a * x)}`], a: iv(`(${x};+\\infty)`) })),
  'm9m3-t2-5': rule([4, -3], (r) => [r.int(2, 9), r.nz(-8, 8)], (x, y) => ({ m: ['f(x)=\\frac{k}{x}', `(${x};${y})`, 'k'], a: n(x * y) })),
  'm9m3-t3-1': rule([3, 5], (r) => [r.nz(-7, 8), r.nz(-9, 9)], (h, c) => ({ m: [`y=${quad(1, -2 * h, c)}`], a: n(h) })),
  'm9m3-t3-2': rule([3, 5], (r) => [r.nz(-5, 5), r.nz(-9, 9)], (h, c) => ({ m: [`f(x)=${quad(1, -2 * h, c)}`], a: n(c - h * h) })),
  'm9m3-t3-4': rule([-4, 2], (r) => two(r, -7, 7), (p, q) => ({ m: [`f(x)=${quad(1, -(p + q), p * q)}`], a: roots(p, q) })),
  'm9m3-t3-5': rule([2], (r) => [r.nz(-8, 8)], (h) => ({ m: [`y=x^2${term(2 * h, 'x')}+c`, 'Ox', 'c'], a: n(h * h) })),
  'm9m3-t4-1': rule([-2], (r) => [r.pick([-1, -3, -4, -5, -10, 2, 3, 4, 5])], (a) => ({ m: ['f(x)=x^3', `f(${a})`], a: n(a ** 3) })),
  'm9m3-t4-2': rule([3], (r) => [r.pick([-1, -2, -3, -4, -5, 2, 4, 5, 6, 10])], (a) => ({ m: ['x', 'f(x)=x^3', `${a ** 3}`], a: roots(a) })),
  'm9m3-t4-5': rule([1], (r) => [r.int(2, 9)], (a) => ({ m: ['x', `x^3=${co(a * a)}x`], a: roots(-a, 0, a) })),

  'm9m4-t1-1': rule([5, 2, 5, 8], drawLinear, (a, c, x, b) => linear(a, c, x, b)),
  'm9m4-t1-2': rule([3, 2, 5], until((r) => [r.int(2, 7), r.int(1, 6), r.nz(-5, 9)], (a, b, x) => a * (x - b) !== x), (a, b, x) => ({ m: [`${a}(x-${b})=x${sg(a * (x - b) - x)}`], a: roots(x) })),
  'm9m4-t1-3': rule([2, 3, 2], (r) => { const [a, b] = r.pick([[2, 3], [2, 5], [3, 4], [3, 6], [4, 6], [2, 4], [4, 12]]); return [a, b, r.int(1, 4)] }, (a, b, k) => { const x = lcm(a, b) * k; return { m: [`\\frac{x}{${a}}+\\frac{x}{${b}}=${x / a + x / b}`], a: roots(x) } }),
  'm9m4-t1-5': rule([1, 4], until((r) => [r.nz(-5, 6), r.nz(-5, 6)], (b, c) => 3 * c + 2 * b !== 0), (b, c) => ({ m: [`\\frac{2x${sg(-b)}}{3}=\\frac{x${sg(c)}}{2}`], a: roots(3 * c + 2 * b) })),
  'm9m4-t2-1': rule([2, 5], (r) => two(r, -6, 8), (p, q) => ({ m: [`${quad(1, -(p + q), p * q)}=0`], a: roots(p, q) })),
  'm9m4-t2-2': rule([2, -3, -5], (r) => [r.int(2, 5), r.nz(-7, 7), r.nz(-6, 6)], (a, b, c) => ({ m: [`${quad(a, b, c)}=0`], a: n(b * b - 4 * a * c) })),
  'm9m4-t2-3': rule([1, -3], (r) => [r.pick([-5, -3, -1, 1, 3, 5]), r.nz(-5, 5)], (p, q) => ({ m: [`${quad(2, -p - 2 * q, p * q)}=0`], a: 2 * q < p ? roots(q, fr(p, 2)) : roots(fr(p, 2), q) })),
  'm9m4-t2-4': rule([9, 4], until((r) => [r.nz(-12, 12), r.nz(-8, 8)], (s, q) => s * s - 4 * q > 0), (s, q) => ({ m: [`${quad(1, -s, q)}=0`], a: n(s) })),
  'm9m4-t2-5': rule([1, 2], until((r) => [r.int(1, 4), r.int(2, 6)], (a, b) => a < b), (a, b) => ({ m: [`x^4-${a * a + b * b}x^2+${a * a * b * b}=0`], a: roots(-b, -a, a, b) })),
  'm9m4-t3-1': rule([2, 3], (r) => [r.nz(-7, 9), r.int(2, 8)], (b, x) => ({ m: [`${b < 0 ? '-' : ''}\\frac{${Math.abs(b * x)}}{x}=${b}`], a: roots(x) })),
  'm9m4-t3-2': rule([2], (r) => [r.int(2, 12)], (a) => ({ m: [`\\frac{x^2-${a * a}}{x-${a}}=0`], a: roots(-a) })),
  'm9m4-t3-4': rule([-2, 3], until((r) => [-r.int(1, 6), r.int(2, 8)], (p, q) => p + q > 0), (p, q) => ({ m: [`\\frac{${co(p + q)}x+${-p * q}}{x}=x`], a: roots(p, q) })),
  'm9m4-t4-1': rule([5, 2], until((r) => [r.int(2, 9), r.int(1, 8)], (x, y) => x > y), (x, y) => ({ m: [sys(`x+y=${x + y}`, `x-y=${x - y}`), 'x'], a: roots(x) })),
  'm9m4-t4-2': rule([2, 3], (r) => [r.int(2, 6), r.int(2, 8)], (k, x) => ({ m: [sys(`y=${k}x`, `x+y=${x * (k + 1)}`), 'x'], a: roots(x) })),
  'm9m4-t4-4': rule([3, 5, 3, 7], until((r) => [r.int(2, 6), r.int(2, 7), r.int(1, 6), r.int(1, 13)], (a, c, x, t) => a !== c && a !== 2 && c !== 2 && c * x > t), (a, c, x, t) => ({ m: [sys(`${a}x+2y=${a * x + t}`, `${c}x-2y=${c * x - t}`), 'x\\cdot y'], a: n(fr(x * t, 2)) })),
  'm9m4-t4-5': rule([2, 3], (r) => two(r, -5, 8), (p, q) => ({ m: [sys(`x+y=${p + q}`, `xy=${p * q}`), 'x'], a: roots(p, q) })),
  // The endings of the numerals fit the nouns: «72 лея», «10 предметов».
  'm9m4-t5-1': rule([6, 9, 10, 4], until((r) => [r.int(5, 9), r.int(7, 15), r.int(8, 15), r.int(2, 12)], (t, p, c, k) => { const s = t * (c - k) + p * k; return p > t && k < c && s > 21 && [2, 3, 4].includes(s % 10) && (s % 100 > 20) }),
    (t, p, c, k) => ({ m: [`${t}`, `${p}`, `${c}`, `${t * (c - k) + p * k}`], a: n(k) })),
  'm9m4-t5-2': rule([7, 5], (r) => [r.int(4, 14), r.int(2, 9)], (a, d) => ({ m: [`${d}`, `${a * (a + d)}`], a: n(a) })),
  'm9m4-t5-3': rule([5, 3], (r) => [r.int(4, 12), r.int(2, 9)], (w, d) => ({ m: [`${d}`, `${w * (w + d)}`], a: n(w) })),
  'm9m4-t5-4': rule([45, 15], (r) => [...r.pick([[40, 10], [50, 10], [60, 12], [60, 15], [60, 20], [75, 15], [80, 20], [36, 12]])], (v, d) => ({ m: [`${(v * (v + d)) / d}`, `${d}`, '1'], a: n(v) })),
  'm9m4-t5-5': rule([40, 12], until((r) => [r.pick([35, 36, 37, 38, 39, 40, 45, 46, 47, 48, 49, 50]), r.int(8, 15)], (f, s) => f - 3 * s >= 2 && f - 3 * s <= 20 && (f - 3 * s) % 2 === 0), (f, s) => ({ m: [`${f}`, `${s}`], a: n((f - 3 * s) / 2) })),

  'm9m5-t1-1': rule([2, 3], (r) => [r.int(2, 8), r.nz(-7, 9)], (a, x) => ({ m: [`${a}x${sg(-a * x)}>0`], a: iv(`(${x};+\\infty)`) })),
  'm9m5-t1-2': rule([3, 4], (r) => [r.int(2, 8), r.nz(-7, 7)], (a, k) => ({ m: [`-${a}x\\ge ${a * k}`], a: iv(`(-\\infty;${-k}]`) })),
  'm9m5-t1-3': rule([1, 2, 5], until((r) => [r.nz(-5, 6), r.int(2, 6), r.nz(-3, 9)], (a, _b, k) => a < k), (a, b, k) => ({ m: [sys(`x${sg(-a)}>0`, `${b}x\\le ${b * k}`)], a: iv(`(${a};${k}]`) })),
  'm9m5-t1-4': rule([5, 2, 4, 3], until((r) => [r.int(3, 9), r.int(2, 6), r.nz(-4, 8), r.int(1, 9)], (a, c, x, b) => a > c && (a - c) * x !== b), (a, c, x, b) => ({ m: [`${a}x-${b}<${c}x${sg((a - c) * x - b)}`], a: n(x - 1) })),
  'm9m5-t1-5': rule([2, 7], (r) => [r.int(2, 5), r.int(3, 20)], (a, b) => ({ m: [`x(x-${a})<x^2-${b}`], a: n(Math.floor(b / a) + 1) })),
  'm9m5-t2-1': rule([3], (r) => [r.int(2, 12)], (a) => ({ m: [`x^2-${a * a}<0`], a: iv(`(-${a};${a})`) })),
  'm9m5-t2-2': rule([1, 4], (r) => two(r, -6, 8), (p, q) => ({ m: [`${quad(1, -(p + q), p * q)}\\le 0`], a: iv(`[${p};${q}]`) })),

  'm9m6-t2-1': rule([3, 7], (r) => [r.int(2, 9), r.int(5, 12)], (w, b) => ({ m: [`${w}`, `${b}`], a: n(fr(w, w + b)) })),
  'm9m6-t2-3': rule([15], until((r) => [r.int(4, 48)], (h) => h % 10 !== 0), (h) => ({ m: [dec(h / 100)], a: n(keyDec(1 - h / 100)) })),
  'm9m6-t2-4': rule([20, 6], (r) => [r.pick([20, 25, 30, 40, 50]), r.int(3, 9)], (c, k) => ({ m: ['1', `${c}`, `${k}`], a: n(fr(Math.floor(c / k), c)) })),
  'm9m6-t2-5': rule([5], (r) => [r.int(2, 12)], (s) => ({ m: [`${s}`], a: n(fr(6 - Math.abs(7 - s), 36)) })),
  'm9m6-t3-1': rule([7, 8, 9, 8], until((r) => [r.int(5, 10), r.int(5, 10), r.int(5, 10), r.int(5, 10)], (...x) => x.reduce((a, b) => a + b, 0) % 4 === 0 && new Set(x).size > 1), (...x) => ({ m: x.map(String), a: n(x.reduce((a, b) => a + b, 0) / 4) })),
  'm9m6-t3-2': rule([25, 10], until((r) => [r.pick([20, 25, 50]), r.int(5, 19)], (c, g) => g < c && c !== g * 2), (c, g) => ({ m: [`${c}`, `${g}`], a: n((100 * g) / c) })),
  'm9m6-t3-4': rule([6, 4, 5, 7, 8], until((r) => [r.int(5, 9), r.int(3, 10), r.int(3, 10), r.int(3, 10), r.int(3, 10)], (m, ...x) => { const y = 5 * m - x.reduce((a, b) => a + b, 0); return y >= 1 && y <= 12 && new Set(x).size > 2 }), (m, ...x) => ({ m: [`${m}`, ...x.map(String)], a: n(5 * m - x.reduce((a, b) => a + b, 0)) })),
  'm9m6-t3-5': rule([6, 9, 5], until((r) => [r.int(5, 10), r.int(5, 10), r.int(5, 10)], (a, b, c) => a + b + c === 20 && a !== c), (a, b, c) => ({ m: [`${a}`, `${b}`, `${c}`], a: n(keyDec((9 * a + 8 * b + 7 * c) / 20)) })),
  'm9m6-t4-1': rule([15, 240], (r) => [5 * r.int(1, 9), 20 * r.int(3, 24)], (p, c) => ({ m: [`${p}\\%`, `${c}`], a: n((p * c) / 100) })),
  'm9m6-t4-2': rule([350, 10], (r) => [50 * r.int(4, 12), r.pick([4, 6, 8, 10, 12, 14, 16, 20])], (c, p) => ({ m: [`${c}`, `${(c * (100 - p)) / 100}`], a: n(p) })),
  'm9m6-t4-3': rule([400, 20], (r) => [100 * r.int(2, 9), 5 * r.int(1, 9)], (c, p) => ({ m: [`${c}`, `${p}\\%`], a: n((c * (100 - p)) / 100) })),
  'm9m6-t4-4': rule([500], (r) => [50 * r.int(3, 24)], (c) => ({ m: [`${c}`, '20\\%'], a: n(c * 1.2) })),

  'm9m7-t1-1': rule([7], (r) => [r.int(3, 25)], (a) => ({ m: [`${a}`], a: n(2 * a) })),
  'm9m7-t1-4': rule([5, 12, 13], triple, (a, b, c) => ({ m: ['M', `${c}`, 'MA', `${a}`, 'MA'], a: n(b) })),
  'm9m7-t1-5': rule([8, 6, 10], triple, (a, b, c) => ({ m: [`${2 * a}`, `${b}`], a: n(c) })),
  'm9m7-t2-1': rule([40], (r) => [r.int(15, 85)], (a) => ({ m: [`${2 * a}^\\circ`], a: n(a) })),
  'm9m7-t2-2': rule([25], (r) => [r.int(15, 85)], (a) => ({ m: [`${a}^\\circ`], a: n(2 * a) })),
  'm9m7-t2-4': rule([37], (r) => [r.int(15, 85)], (a) => ({ m: [`${a}^\\circ`], a: n(a) })),
  'm9m7-t2-5': rule([28], (r) => [r.int(12, 78)], (a) => ({ m: ['ABC', 'AB', `\\angle A=${a}^\\circ`, '\\angle B'], a: n(90 - a) })),
  'm9m8-t1-1': rule([9], (r) => [r.int(3, 15)], (a) => ({ m: [`${a}`], a: n(a * a) })),
  'm9m8-t1-2': rule([12, 5], (r) => [r.int(6, 15), r.int(3, 9)], (a, h) => ({ m: [`${a}`, `${h}`], a: n(a * h) })),
  'm9m8-t1-3': rule([10, 24], (r) => [2 * r.int(3, 9), 2 * r.int(5, 14)], (p, q) => ({ m: [`${p}`, `${q}`], a: n((p * q) / 2) })),
  'm9m8-t1-4': rule([6], (r) => [2 * r.int(2, 10)], (d) => ({ m: [`${d}`], a: n((d * d) / 2) })),
  'm9m8-t1-5': rule([8, 6], (r) => [2 * r.int(3, 8), r.int(3, 11)], (a, b) => ({ m: [`${a}`, `${b}`, '30^\\circ'], a: n((a * b) / 2) })),
  'm9m8-t2-1': rule([14, 6], (r) => [2 * r.int(3, 10), r.int(3, 11)], (a, h) => ({ m: [`${a}`, `${h}`], a: n((a * h) / 2) })),
  'm9m8-t2-2': rule([5, 12], (r) => [r.int(3, 11), 2 * r.int(2, 8)], (a, b) => ({ m: [`${a}`, `${b}`], a: n((a * b) / 2) })),
  'm9m8-t2-3': rule([13, 14, 15], (r) => [...r.pick(HERON)], (a, b, c) => { const p = (a + b + c) / 2; return { m: [`${a}`, `${b}`, `${c}`], a: n(Math.round(Math.sqrt(p * (p - a) * (p - b) * (p - c)))) } }),
  'm9m8-t2-5': rule([36], (r) => [2 * r.int(5, 40)], (s) => ({ m: [`${s}`], a: n(s / 2) })),
  'm9m8-t3-1': rule([5, 11, 4], until((r) => [r.int(3, 9), r.int(6, 15), r.int(3, 9)], (a, b, h) => a < b && ((a + b) * h) % 2 === 0), (a, b, h) => ({ m: [`${a}`, `${b}`, `${h}`], a: n(((a + b) * h) / 2) })),
  'm9m8-t3-2': rule([9, 6], (r) => [r.int(5, 15), r.int(3, 11)], (l, h) => ({ m: [`${l}`, `${h}`], a: n(l * h) })),
  'm9m8-t3-3': rule([8, 12, 6], until((r) => [r.int(4, 10), r.int(7, 16), r.int(3, 10)], (a, b, h) => a < b && ((a + b) * h) % 2 === 0), (a, b, h) => ({ m: [`${((a + b) * h) / 2}`, `${a}`, `${b}`], a: n(h) })),
  'm9m8-t3-4': rule([6, 3, 4, 5], (r) => [r.int(4, 12), ...triple(r)], (a, p, h, c) => ({ m: [`${a}`, `${a + 2 * p}`, `${c}`], a: n((a + p) * h) })),
  'm9m8-t4-1': rule([5], (r) => [r.int(2, 14)], (a) => ({ m: [`${a}`, '\\pi'], a: n(pi(a * a)) })),
  'm9m8-t4-2': rule([4], (r) => [r.int(2, 14)], (a) => ({ m: [`${a}`, '\\pi'], a: n(pi(2 * a)) })),
  'm9m8-t4-3': rule([9], (r) => [r.int(2, 14)], (a) => ({ m: [`${2 * a}\\pi`], a: n(a) })),
  'm9m8-t4-4': rule([6], (r) => [r.int(3, 15)], (a) => ({ m: [`${a}`], a: n(a) })),

  'm9m9-t1-5': rule([2, 3, 6, 7], (r) => [...r.pick(DIAGONALS)], (a, b, c, d) => ({ m: [`${a}`, `${b}`, `${c}`], a: n(d) })),
  'm9m9-t2-1': rule([4], (r) => [r.int(2, 10)], (a) => ({ m: [`${a}`], a: n(a ** 3) })),
  'm9m9-t2-2': rule([5], (r) => [r.int(2, 12)], (a) => ({ m: [`${a}`], a: n(6 * a * a) })),
  'm9m9-t2-3': rule([15, 8], (r) => [r.int(8, 30), r.int(3, 12)], (s, h) => ({ m: [`${s}`, `${h}`], a: n(s * h) })),
  'm9m9-t2-4': rule([3, 4, 5, 10], (r) => [...triple(r), r.int(5, 12)], (a, b, c, h) => ({ m: [`${a}`, `${b}`, `${h}`], a: n((a + b + c) * h) })),
  'm9m9-t2-5': rule([5, 3, 4], (r) => [r.int(4, 10), r.int(2, 5), r.int(3, 6)], (a, b, c) => ({ m: [`${10 * a}\\times ${10 * b}\\times ${10 * c}`], a: n(a * b * c) })),
  'm9m9-t3-1': rule([9, 10], (r) => [r.int(4, 15), r.int(4, 14)], (k, h) => ({ m: [`${3 * k}`, `${h}`], a: n(k * h) })),
  'm9m9-t3-2': rule([3, 4, 5], triple, (p, _h, l) => ({ m: [`${2 * p}`, `${l}`], a: n(4 * p * l) })),
  'm9m9-t3-3': rule([3, 4, 5], triple, (p, h, l) => ({ m: [`${2 * p}`, `${l}`], a: n(h) })),
  'm9m9-t3-4': rule([3, 4, 5], triple, (p, h, l) => ({ m: [`${2 * p}`, `${l}`], a: n((4 * p * p * h) / 3) })),
  'm9m10-t1-1': rule([3, 5], (r) => [r.int(2, 9), r.int(3, 12)], (a, h) => ({ m: [`${a}`, `${h}`, '\\pi'], a: n(pi(a * a * h)) })),
  'm9m10-t1-2': rule([4, 7], (r) => [r.int(2, 9), r.int(3, 12)], (a, h) => ({ m: [`${a}`, `${h}`, '\\pi'], a: n(pi(2 * a * h)) })),
  'm9m10-t1-3': rule([10], (r) => [2 * r.int(2, 14)], (a) => ({ m: [`${a}`], a: n(a / 2) })),
  'm9m10-t1-4': rule([2, 3], (r) => [r.int(2, 7), r.int(3, 10)], (a, h) => ({ m: [`${a}`, `${h}`, '\\pi'], a: n(pi(2 * a * (a + h))) })),
  'm9m10-t2-1': rule([3, 4], until((r) => [r.int(2, 9), r.int(3, 12)], (a, h) => (a * a * h) % 3 === 0), (a, h) => ({ m: [`${a}`, `${h}`, '\\pi'], a: n(pi((a * a * h) / 3)) })),
  'm9m10-t2-2': rule([6, 8, 10], triple, (a, h, l) => ({ m: [`${a}`, `${h}`], a: n(l) })),
  'm9m10-t2-3': rule([5, 13], until((r) => [r.int(2, 9), r.int(5, 15)], (a, l) => a < l), (a, l) => ({ m: [`${a}`, `${l}`, '\\pi'], a: n(pi(a * l)) })),
  'm9m10-t2-4': rule([30], (r) => [r.int(5, 60)], (v) => ({ m: [`${3 * v}`], a: n(v) })),
  'm9m10-t2-5': rule([2, 3, 4, 5], (r) => [r.int(2, 6), ...triple(r)], (a, p, h, l) => ({ m: [`${a}`, `${a + p}`, `${h}`], a: n(l) })),
  'm9m10-t3-1': rule([3], (r) => [r.int(1, 12)], (a) => ({ m: [`${a}`, '\\pi'], a: n(pi(4 * a ** 3, 3)) })),
  'm9m10-t3-2': rule([5], (r) => [r.int(2, 12)], (a) => ({ m: [`${a}`, '\\pi'], a: n(pi(4 * a * a)) })),
  'm9m10-t3-3': rule([4], (r) => [r.int(2, 12)], (a) => ({ m: [`${4 * a * a}\\pi`], a: n(a) })),
  'm9m10-t3-4': rule([8, 6, 10], triple, (p, d, R) => ({ m: [`${R}`, `${d}`], a: n(p) })),
  'm9m10-t3-5': rule([3, 3], (r) => [...r.pick([[6, 6], [3, 2], [6, 4], [6, 3], [6, 12], [9, 9], [3, 6], [12, 12], [9, 6]])], (R, a) => ({ m: [`${R}`, `${a}`], a: n((4 * R ** 3) / (3 * a * a)) })),

  /* ================= grade 10 ================= */
  'm10m3-t1-1': rule([3], (r) => [r.pick([1, 2, 4, 5, 6, 10])], (a) => ({ m: [`\\sqrt[3]{-${a ** 3}}`], a: n(-a) })),
  'm10m3-t1-2': rule([3, 2], (r) => [r.pick(ROOTFREE), r.int(2, 5)], (k, s) => ({ m: [`\\sqrt{${k * s * s}}\\cdot\\sqrt{${k}}`], a: n(k * s) })),
  'm10m3-t1-3': rule([2, 5, 2], until((r) => [r.pick(ROOTFREE), r.int(4, 7), r.int(2, 5)], (_k, a, b) => a > b + 1), (k, a, b) => ({ m: [`\\sqrt{${k * a * a}}-\\sqrt{${k * b * b}}`], a: n(`${a - b}\\sqrt{${k}}`) })),
  'm10m3-t1-4': rule([2, 3], (r) => [r.int(2, 7), r.pick(ROOTFREE)], (k, q) => ({ m: [`\\frac{${k * q}}{\\sqrt{${q}}}`], a: n(`${k}\\sqrt{${q}}`) })),
  'm10m3-t1-6': rule([3, 5, 3, 2], until((r) => [r.pick([2, 3, 5]), r.int(3, 7), r.int(2, 6), r.int(2, 5)], (_k, a, b, c) => a !== b && b !== c && a - b + c > 1), (k, a, b, c) => ({ start: `\\sqrt{${k * a * a}}-\\sqrt{${k * b * b}}+\\sqrt{${k * c * c}}`, a: n(`${a - b + c}\\sqrt{${k}}`) })),
  'm10m3-t2-1': rule([3, 2, 3], (r) => [...r.pick([[2, 2, 3], [2, 3, 2], [3, 3, 2], [4, 3, 2], [5, 2, 3], [2, 3, 4], [2, 4, 3], [5, 3, 2], [2, 5, 3], [2, 2, 5]])], (b, p, q) => ({ m: [`${b ** q}^{\\frac{${p}}{${q}}}`], a: n(b ** p) })),
  'm10m3-t2-2': rule([2, 3, 4], (r) => [...r.pick([[2, 2, 3], [2, 3, 2], [3, 3, 2], [3, 2, 3], [4, 3, 2], [5, 2, 3], [2, 4, 3], [5, 3, 2], [2, 2, 5]])], (b, p, q) => ({ m: [`${b ** q}^{-\\frac{${p}}{${q}}}`], a: n(fr(1, b ** p)) })),
  'm10m3-t2-3': rule([2, 2], (r) => [r.int(2, 5), r.int(2, 9)], (a, b) => ({ m: [`${a ** 3}^{\\frac{1}{3}}\\cdot ${b * b}^{\\frac{1}{2}}`], a: n(a * b) })),
  'm10m3-t2-4': rule([1, 3, 2], until((r) => { const c = r.int(2, 5); return [r.int(1, 7), r.int(1, 9), c] }, (a, b, c) => (a + b) % c === 0 && gcd(a, c) === 1 && (a + b) / c > 1), (a, b, c) => ({ m: [`x^{\\frac{${a}}{${c}}}\\cdot x^{\\frac{${b}}{${c}}}`, 'x>0'], a: { kind: 'expression', value: `x^${(a + b) / c}` } })),
  'm10m3-t3-1': rule([2, 5], (r) => [...r.pick([[2, 3], [2, 4], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [4, 3], [6, 2], [7, 2]])], (b, k) => ({ m: [`\\log_${b} ${b ** k}`], a: n(k) })),
  'm10m3-t3-2': rule([2], (r) => [r.int(1, 6)], (k) => ({ m: [`\\lg 0{,}${'0'.repeat(k - 1)}1`], a: n(-k) })),
  'm10m3-t3-3': rule([3, 2, 2], until((r) => [r.int(2, 5), r.int(2, 3), r.int(2, 7)], (b, _k, c) => b !== c), (b, k, c) => ({ m: [`\\log_${b} ${b ** k * c}-\\log_${b} ${c}`], a: n(k) })),
  'm10m3-t3-4': rule([3, 7], until((r) => [r.int(2, 9), r.int(2, 12)], (b, c) => b !== c), (b, c) => ({ m: [`${b}^{\\log_${b} ${c}}`], a: n(c) })),
  'm10m3-t3-5': rule([2, 3], (r) => [...r.pick([[2, 2], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [5, 2], [4, 2], [4, 3]])], (b, k) => ({ m: [`\\log_{\\frac{1}{${b}}} ${b ** k}`], a: n(-k) })),
  'm10m3-t3-6': rule([6, 4, 9], (r) => [...r.pick([[6, 2, 18], [6, 3, 12], [10, 4, 25], [10, 5, 20], [10, 2, 50], [12, 9, 16], [12, 8, 18], [12, 6, 24], [15, 9, 25], [15, 5, 45]])], (b, u, v) => ({ start: b < 10 ? `\\log_${b} ${u}+\\log_${b} ${v}` : `\\log_{${b}} ${u}+\\log_{${b}} ${v}`, a: n(2) })),

  'm10m7-t1-1': rule([3, 2, 12, 7], drawLinear, (a, c, x, b) => linear(a, c, x, b)),
  'm10m7-t1-2': rule([3, 2, 1], (r) => { const [a, b] = r.pick([[5, 2], [4, 3], [6, 3], [6, 4], [4, 2], [5, 3], [3, 2]]); return [a, b, r.int(1, 4)] }, (a, b, k) => { const x = lcm(a, b) * k; return { m: [`\\frac{x}{${a}}+\\frac{x}{${b}}=${x / a + x / b}`], a: roots(x) } }),
  'm10m7-t1-3': rule([2, 5, 4], until((r) => [r.int(2, 7), r.int(1, 12), r.nz(-4, 9)], (a, b, x) => a * x !== b), (a, b, x) => ({ m: [`${a}x-${b}>${a * x - b}`], a: iv(`(${x};+\\infty)`) })),
  'm10m7-t1-4': rule([3, 4], (r) => [r.int(2, 8), r.nz(-7, 7)], (a, k) => ({ m: [`-${a}x\\le ${a * k}`], a: iv(`[${-k};+\\infty)`) })),
  'm10m7-t1-5': rule([5, 1, 3, 6], until((r) => [r.int(3, 8), r.int(1, 5), r.int(2, 6), r.nz(-4, 9)], (a, b, c, x) => a > c && a * (x - b) !== c * x), (a, b, c, x) => ({ start: `${a}(x-${b})=${c}x${sg(a * (x - b) - c * x)}`, a: roots(x) })),
  'm10m7-t1-6': rule([2, 5], (r) => [r.nz(-7, 7), r.int(1, 10)], (a, b) => ({ m: [`|x${sg(-a)}|=${b}`], a: roots(a - b, a + b) })),
  'm10m7-t2-1': rule([2, 3], (r) => two(r, -7, 8), (p, q) => ({ m: [`${quad(1, -(p + q), p * q)}=0`], a: roots(p, q) })),
  'm10m7-t2-3': rule([3], (r) => [r.nz(-9, 9)], (a) => ({ m: [`${quad(1, -2 * a, a * a)}=0`], a: roots(a) })),
  'm10m7-t2-4': rule([1, 3], (r) => two(r, -6, 8), (p, q) => ({ m: [`${quad(1, -(p + q), p * q)}<0`], a: iv(`(${p};${q})`) })),
  'm10m7-t2-5': rule([3], (r) => [r.int(2, 12)], (a) => ({ m: [`x^2-${a * a}\\ge 0`], a: iv(`(-\\infty;-${a}]\\cup[${a};+\\infty)`) })),
  'm10m7-t2-6': rule([2, 3], (r) => two(r, -7, 8), (p, q) => ({ m: [quad(1, -(p + q), p * q)], a: ex(`(x${sg(-p)})(x${sg(-q)})`, 'factored') })),
  'm10m7-t2-7': rule([-1, 2], (r) => [r.pick([-5, -3, -1, 1, 3, 5]), r.nz(-5, 5)], (p, q) => ({ start: `${quad(2, -p - 2 * q, p * q)}=0`, a: 2 * q < p ? roots(q, fr(p, 2)) : roots(fr(p, 2), q) })),
  'm10m7-t2-8': rule([2, 1], (r) => [r.nz(-7, 8), r.nz(-9, 9)], (h, c) => ({ m: [`y=${quad(1, -2 * h, c)}`], a: n(h) })),
  'm10m7-t3-1': rule([3, 2], until((r) => [r.nz(-7, 9), r.int(2, 7)], (a, b) => b * b !== a), (a, b) => ({ m: [`\\sqrt{x${sg(a)}}=${b}`], a: roots(b * b - a) })),
  // √(2x+c) = x−d: u is the root, v = 2d+2−u the extraneous one, which the check removes.
  'm10m7-t3-2': rule([2, 5], until((r) => { const d = r.int(1, 6); return [d, d + r.int(3, 6)] }, (d, u) => d * d !== u * (2 * d + 2 - u)), (d, u) => ({ m: [`\\sqrt{2x${sg(d * d - u * (2 * d + 2 - u))}}=x-${d}`], a: roots(u) })),
  'm10m7-t3-3': rule([3], (r) => [r.int(2, 9)], (k) => ({ start: `\\sqrt{x+${k * (k - 1)}}=x`, a: roots(k) })),
  'm10m7-t3-4': rule([1, 2], (r) => [r.nz(-7, 7), r.int(2, 4)], (a, b) => ({ m: [`\\sqrt[3]{x${sg(-a)}}=${b}`], a: roots(b ** 3 + a) })),
  'm10m7-t3-5': rule([2, 3], (r) => [r.nz(-6, 7), r.int(2, 6)], (a, b) => ({ m: [`\\sqrt{x${sg(-a)}}<${b}`], a: iv(`[${a};${a + b * b})`) })),
  'm10m7-t4-1': rule([2, 5], (r) => [...r.pick([[2, 3], [2, 4], [2, 6], [2, 7], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [7, 2]])], (b, k) => ({ m: [`${b}^x=${b ** k}`], a: roots(k) })),
  'm10m7-t4-2': rule([3, 1, 3], (r) => [r.pick([2, 3, 5]), r.nz(-5, 5), r.int(2, 3)], (b, a, k) => ({ m: [`${b}^{x${sg(-a)}}=${b ** k}`], a: roots(k + a) })),
  'm10m7-t4-3': rule([4, 2], (r) => [...r.pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [4, 3], [5, 2], [5, 3], [7, 2]])], (b, k) => ({ m: [`${b}^x=\\frac{1}{${b ** k}}`], a: roots(-k) })),
  'm10m7-t4-4': rule([2, 3], (r) => [...r.pick([[2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [4, 3]])], (b, k) => ({ m: [`${b}^x>${b ** k}`], a: iv(`(${k};+\\infty)`) })),
  'm10m7-t4-5': rule([2, 2], (r) => [...r.pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [4, 2]])], (b, k) => ({ m: [`\\left(\\frac{1}{${b}}\\right)^x\\ge ${b ** k}`], a: iv(`(-\\infty;-${k}]`) })),
  'm10m7-t4-6': rule([0, 1], until((r) => [r.int(0, 3), r.int(1, 4)], (p, q) => p < q), (p, q) => ({ start: `4^x-${2 ** p + 2 ** q}\\cdot 2^x+${2 ** (p + q)}=0`, a: roots(p, q) })),
  'm10m7-t5-1': rule([2, 3], (r) => [...r.pick([[2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [4, 3], [7, 2]])], (b, k) => ({ m: [`\\log_${b} x=${k}`], a: roots(b ** k) })),
  'm10m7-t5-2': rule([3, 1, 2], (r) => [r.pick([2, 3, 5]), r.nz(-7, 7), r.int(2, 3)], (b, a, k) => ({ m: [`\\log_${b}(x${sg(-a)})=${k}`], a: roots(b ** k + a) })),
  'm10m7-t5-3': rule([2, 1], (r) => [r.int(1, 9), r.int(1, 9)], (a, b) => ({ m: [`\\lg(x+${a})=\\lg(2x-${b})`], a: roots(a + b) })),
  'm10m7-t5-4': rule([2, 3], (r) => [...r.pick([[2, 2], [2, 4], [2, 5], [3, 2], [3, 3], [5, 2], [4, 2], [4, 3], [7, 2]])], (b, k) => ({ m: [`\\log_${b} x<${k}`], a: iv(`(0;${b ** k})`) })),
  'm10m7-t5-5': rule([2, 1, 1], (r) => [r.pick([2, 3, 5]), r.nz(-6, 6), r.int(1, 2)], (b, a, k) => ({ m: [`\\log_{\\frac{1}{${b}}}(x${sg(-a)})\\ge -${k}`], a: iv(`(${a};${a + b ** k}]`) })),
  'm10m7-t5-6': rule([1, 2, 3, 3], (r) => [...r.pick([[3, 2, 4, 5], [2, 2, 5, 6], [6, 2, 6, 10], [1, 3, 1, 2], [3, 3, 3, 6], [7, 2, 5, 9], [4, 3, 2, 5], [2, 5, 1, 3]])], (a, b, k, x) => ({ start: `\\log_${b}(x+${a})+\\log_${b}(x-${a})=${k}`, a: roots(x) })),

  /* ================= grade 11 ================= */
  'm11m1-t2-1': rule([5, 3, 10], (r) => [r.nz(-8, 9), r.nz(-5, 7), r.int(10, 20)], (a, d, k) => ({ m: [`a_1=${a}`, `r=${d}`, `a_{${k}}`], a: n(a + d * (k - 1)) })),
  'm11m1-t2-2': rule([2, 40, 20], (r) => { const k = r.pick([20, 30, 40]); const a = r.int(1, 9); return [a, a + (k - 1) * r.int(2, 4), k] }, (a, z, k) => ({ m: [`a_1=${a}`, `a_{${k}}=${z}`, `${k}`], a: n(((a + z) * k) / 2) })),
  'm11m1-t2-3': rule([3, 2, 6], (r) => [r.int(2, 7), r.pick([-2, 2, 3]), r.int(4, 7)], (b, q, k) => ({ m: [`b_1=${b}`, `q=${q}`, `b_${k}`], a: n(b * q ** (k - 1)) })),
  'm11m1-t2-4': rule([1, 3, 5], (r) => [r.int(1, 5), r.pick([2, 3]), r.int(5, 6)], (b, q, k) => ({ m: [`b_1=${b}`, `q=${q}`, `${k}`], a: n((b * (q ** k - 1)) / (q - 1)) })),
  'm11m1-t2-5': rule([2, 5, 1], until((r) => [r.int(1, 5), r.int(2, 7), r.int(1, 3)], (a, b) => a < b), (a, b, k) => ({ m: [`${k * a * a}`, 'x', `${k * b * b}`, 'x'], a: roots(k * a * b) })),
  'm11m2-t4-1': rule([3], (r) => [r.int(2, 12)], (a) => ({ m: [`\\lim\\limits_{x\\to ${a}}\\frac{x^2-${a * a}}{x-${a}}`], a: n(2 * a) })),
  'm11m2-t4-2': rule([2], (r) => [r.int(1, 9)], (a) => ({ m: [`\\lim\\limits_{x\\to 0}\\frac{\\sqrt{x+${a * a}}-${a}}{x}`], a: n(fr(1, 2 * a)) })),
  'm11m2-t4-3': rule([5], (r) => [r.int(2, 12)], (k) => ({ m: [`\\lim\\limits_{x\\to 0}\\frac{\\sin ${k}x}{x}`], a: n(k) })),
  'm11m2-t4-4': rule([3, 1, 2, 1], (r) => [r.int(2, 9), r.nz(-5, 5), r.int(2, 9), r.int(1, 7)], (a, b, c, d) => ({ m: [`\\lim\\limits_{x\\to +\\infty}\\frac{${a}x^2${term(b, 'x')}}{${c}x^2-${d}}`], a: n(fr(a, c)) })),
  'm11m2-t4-5': rule([2, 3], until((r) => [r.int(1, 7), r.int(1, 8)], (a, b) => a !== b), (a, b) => ({ m: [`\\lim\\limits_{x\\to ${a}}\\frac{x^2-${a + b}x+${a * b}}{x-${a}}`], a: n(a - b) })),
  'm11m4-t2-1': rule([3], (r) => [r.nz(-7, 9)], (a) => ({ m: ['f(x)=x^2', `x_0=${a}`], a: n(2 * a) })),
  'm11m4-t2-2': rule([1], (r) => [r.nz(-6, 7)], (a) => ({ m: ['f(x)=x^2', `x_0=${a}`, 'y=g(x)', 'g(x)'], a: ex(`${2 * a}x-${a * a}`) })),
  'm11m4-t2-3': rule([1], (r) => [r.nz(-4, 4)], (a) => ({ m: ['f(x)=x^3', `x_0=${a}`, 'y=g(x)', 'g(x)'], a: ex(`${3 * a * a}x${sg(-2 * a ** 3)}`) })),
  'm11m4-t2-4': rule([2], (r) => [r.nz(-8, 9)], (h) => ({ m: [`f(x)=x^2${term(-2 * h, 'x')}`, 'Ox'], a: roots(h) })),
  'm11m4-t3-1': rule([5], (r) => [r.int(3, 9)], (k) => ({ m: [`f(x)=x^${k}`], a: ex(`${k}x^${k - 1}`) })),
  'm11m4-t4-1': rule([3, -5, 7], (r) => [r.int(2, 9), r.nz(-9, 9), r.nz(-9, 9)], (a, b, c) => ({ m: [`f(x)=${quad(a, b, c)}`], a: ex(`${2 * a}x${sg(b)}`) })),
  'm11m4-t4-3': rule([1], (r) => [r.int(2, 9)], (a) => ({ m: [`f(x)=\\frac{x}{x+${a}}`], a: ex(`\\frac{${a}}{(x+${a})^2}`) })),
  'm11m4-t4-4': rule([2, 1, 3], (r) => [r.int(2, 5), r.nz(-5, 5), r.int(3, 5)], (a, b, k) => ({ m: [`f(x)=(${a}x${sg(b)})^${k}`], a: ex(`${a * k}(${a}x${sg(b)})^${k - 1}`) })),
  'm11m5-t1-1': rule([1], (r) => [r.int(2, 7)], (a) => ({ m: [`f(x)=x^3-${3 * a * a}x`], a: roots(-a, a) })),
  'm11m5-t1-2': rule([2], (r) => [r.int(1, 7)], (a) => ({ m: [`f(x)=x^3-${3 * a * a}x`], a: roots(-a) })),
  'm11m5-t1-3': rule([3, 1], (r) => [r.nz(-7, 8), r.nz(-9, 9)], (h, c) => ({ m: [`f(x)=${quad(1, -2 * h, c)}`], a: roots(h) })),
  'm11m5-t1-4': rule([2, 5], until((r) => [r.int(1, 4), r.int(3, 10)], (h, b) => b > 2 * h), (h, b) => ({ m: [`f(x)=x^2-${2 * h}x`, `[0;${b}]`], a: n(b * b - 2 * h * b) })),
  'm11m5-t1-5': rule([4], (r) => [r.nz(-7, 9)], (h) => ({ m: [`f(x)=x^2${term(-2 * h, 'x')}`], a: iv(`[${h};+\\infty)`) })),
  'm11m6-t1-1': rule([3, 4, 5], triple, (a, b, c) => ({ m: [`z=${a}-${b}i`], a: n(c) })),
  'm11m6-t1-2': rule([2, 3, 4, 5], (r) => [r.nz(-6, 7), r.int(2, 7), r.int(1, 8), r.int(2, 7)], (a, b, c, d) => ({ m: [`(${a}+${b}i)+(${c}-${d}i)`], a: n(a + c) })),
  'm11m6-t1-3': rule([1, 2, 3, 1], (r) => [r.int(1, 6), r.int(1, 5), r.int(1, 6), r.int(1, 5)], (a, b, c, d) => ({ m: [`(${a}+${co(b)}i)(${c}+${co(d)}i)`], a: n(a * c - b * d) })),
  'm11m6-t1-4': rule([2, 1], (r) => [r.int(1, 7), r.int(1, 6)], (a, b) => ({ m: ['z\\cdot\\overline{z}', `z=${a}+${co(b)}i`], a: n(a * a + b * b) })),
  'm11m7-t2-1': rule([3, 1, 2, 4], (r) => [r.int(1, 7), r.int(1, 6), r.int(1, 6), r.int(1, 7)], (a, b, c, d) => ({ m: [`\\begin{vmatrix}${a}&${b}\\\\${c}&${d}\\end{vmatrix}`], a: n(a * d - b * c) })),
  'm11m7-t2-2': rule([-1, 5, 2, -3], (r) => [-r.int(1, 6), r.int(1, 7), r.int(1, 6), -r.int(1, 6)], (a, b, c, d) => ({ m: [`\\begin{vmatrix}${a}&${b}\\\\${c}&${d}\\end{vmatrix}`], a: n(a * d - b * c) })),
  'm11m7-t2-3': rule([2, 7, 1, 3, 5, 4], (r) => [r.int(1, 5), r.int(1, 9), r.int(1, 9), r.int(2, 5), r.int(1, 9), r.int(2, 6)], (a, b, c, d, e, f) => ({ m: [`\\begin{vmatrix}${a}&${b}&${c}\\\\0&${d}&${e}\\\\0&0&${f}\\end{vmatrix}`], a: n(a * d * f) })),
  'm11m7-t2-4': rule([2, 8], (r) => [...r.pick([[1, 4], [1, 9], [3, 12], [2, 18], [4, 9], [3, 27], [5, 20], [12, 3], [9, 4], [1, 25]])], (p, q) => { const s = Math.round(Math.sqrt(p * q)); return { m: ['x', `\\begin{pmatrix}x&${p}\\\\${q}&x\\end{pmatrix}`], a: roots(-s, s) } }),

  /* ================= grade 12 ================= */
  'm12m1-t1-1': rule([1, 3], (r) => [r.int(1, 5), r.int(3, 7)], (c, k) => ({ m: [`f(x)=${c * k}x^${k - 1}`, 'C'], a: anti(`${co(c)}x^${k}`) })),
  'm12m1-t1-4': rule([1], (r) => [r.int(2, 9)], (a) => ({ m: [`\\int(e^x+${2 * a}x)\\,dx`, 'C'], a: anti(`e^x+${co(a)}x^2`) })),
  'm12m1-t1-6': rule([1, 1, 3], until((r) => [r.int(1, 5), r.int(1, 3), r.nz(-6, 9)], (a, p, q) => q !== a * p * p), (a, p, q) => ({ m: ['F', `f(x)=${2 * a}x`, `F(${p})=${q}`], a: ex(`${co(a)}x^2${sg(q - a * p * p)}`) })),
  'm12m1-t2-1': rule([2, 1, 5], (r) => [r.int(2, 5), r.nz(-5, 5), r.int(3, 7)], (a, b, k) => ({ m: [`\\int(${a}x${sg(b)})^${k}\\,dx`, 'C'], a: anti(`\\frac{(${a}x${sg(b)})^${k + 1}}{${a * (k + 1)}}`) })),
  'm12m1-t2-2': rule([3], (r) => [r.int(2, 9)], (k) => ({ m: [`\\int\\sin(${k}x)\\,dx`, 'C'], a: anti(`-\\frac{\\cos(${k}x)}{${k}}`) })),
  'm12m1-t2-3': rule([5], (r) => [r.int(2, 9)], (k) => ({ m: [`\\int e^{${k}x}\\,dx`, 'C'], a: anti(`\\frac{e^{${k}x}}{${k}}`) })),
  'm12m1-t2-4': rule([1], (r) => [r.int(2, 9)], (a) => ({ m: [`\\int\\frac{2x}{x^2+${a}}\\,dx`, 'C'], a: anti(`\\ln(x^2+${a})`) })),

  /* ---- grade 10, module 4: geometry with drawings ---- */
  'm10m4-t1-1': rule([125], (r) => [r.int(25, 155)], (a) => ({ m: ['AOC', 'COB', ang('AOC', a), 'COB'], figure: draw.adjacent(a), a: n(180 - a) })),
  'm10m4-t1-2': rule([38], (r) => [r.int(25, 150)], (a) => ({ m: ['AB', 'CD', 'O', ang('AOC', a), 'BOD'], figure: draw.vertical(a), a: n(a) })),
  'm10m4-t1-3': rule([64], (r) => [r.int(40, 80)], (a) => ({ m: ['AB', 'CD', 'E', 'F', ang('AEF', a), 'EFD'], figure: draw.secant(a, 'AEF'), a: n(a) })),
  'm10m4-t1-4': rule([108], (r) => [r.int(100, 140)], (a) => ({ m: ['AB', 'CD', 'E', 'F', ang('BEF', a), 'EFD'], figure: draw.secant(180 - a, 'BEF'), a: n(180 - a) })),
  'm10m4-t1-5': rule([62, 48], until((r) => [r.int(40, 75), r.int(35, 65)], (a, b) => a + b >= 90 && a + b <= 130), (a, b) => ({ m: ['ABC', ang('A', a), ang('B', b), 'D', 'AC', 'C', 'BCD'], figure: draw.exterior(a, b), a: n(a + b) })),
  'm10m4-t1-6': rule([30, 80], until((r) => [r.int(20, 40), r.int(60, 110)], (d, c) => (c - d) % 2 === 0 && c - d >= 36), (d, c) => ({ m: ['OB', 'AOC', 'OD', 'AOB', ang('AOD', d), ang('DOC', c), 'BOD'], figure: draw.bisectedAngle(d, c), a: n((c - d) / 2) })),
  'm10m4-t2-1': rule([35], (r) => [r.int(34, 65)], (a) => ({ m: ['BAC', `${a}°`, 'BOC'], figure: draw.centralAngle(a), a: n(2 * a) })),
  'm10m4-t2-2': rule([43], (r) => [r.int(25, 55)], (a) => ({ m: ['A', 'B', 'C', 'D', ang('BAC', a), 'BDC'], figure: draw.sameArc(a), a: n(a) })),
  'm10m4-t2-3': rule([28], (r) => [r.int(20, 70)], (a) => ({ m: ['A', 'B', 'C', 'AC', ang('BAC', a), 'ACB'], figure: draw.onDiameter(a), a: n(90 - a) })),
  'm10m4-t2-4': rule([130], (r) => [r.int(95, 145)], (a) => ({ m: ['BA', 'BC', 'O', 'A', 'C', ang('AOC', a), 'ABC'], figure: draw.tangentAngle(a), a: n(180 - a) })),
  'm10m4-t2-5': rule([9], (r) => [r.int(4, 25)], (ab) => ({ m: ['BA', 'BC', 'A', 'C', ang('ABC', 60), eqs('AB', ab), 'AC'], figure: draw.tangentChord(ab), a: n(ab) })),
  'm10m4-t2-6': rule([4, 6, 3], until((r) => [r.int(3, 12), r.int(3, 12), r.int(3, 12)], (p, q, s) => whole((p * q) / s) && (p * q) / s !== s && Math.max(p, q, s, (p * q) / s) <= 3 * Math.min(p, q, s, (p * q) / s)),
    (p, q, s) => ({ m: ['AC', 'BD', 'E', eqs('AE', p), eqs('EC', q), eqs('BE', s), 'ED'], figure: draw.chords(p, q, s), a: n((p * q) / s) })),
  'm10m4-t2-7': rule([12, 20], until((r) => [r.int(4, 25), r.int(4, 25)], (p, q) => p !== q && Math.max(p, q) <= 2.2 * Math.min(p, q)), (p, q) => ({ w: [p, q], figure: draw.touching(p, q), a: n(p + q) })),
  'm10m4-t3-1': rule([14, 18], until((r) => [r.int(6, 26), r.int(8, 24)], (c, s) => c !== s && calm(c, s, s)), (c, s) => ({ m: [...abc, eqs('AB', c), 'AC'], w: [c + 2 * s], figure: draw.isosceles(c, s), a: n(s) })),
  'm10m4-t3-2': rule([40], (r) => [2 * r.int(15, 50)], (v) => ({ m: [...abc, 'AB=BC', ang('B', v), 'A'], figure: draw.isoscelesAngle(v), a: n((180 - v) / 2) })),
  'm10m4-t3-3': rule([9], (r) => [r.int(4, 30)], (v) => ({ m: ['AB', 'CD', 'O', eqs('BD', v), 'AC'], figure: draw.halved(v), a: n(v) })),
  'm10m4-t3-4': rule([5, 12, 13], (r) => [...r.pick(ISOSCELES)], (half, h, s) => ({ w: [2 * (half + s), s - 2 * half], figure: draw.isoscelesHeight(2 * half, s), a: n(h) })),
  'm10m4-t3-5': rule([3, 4, 5, 4], (r) => [...r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), r.int(2, 9)], (p, q, c, k) => ({ m: [`${p}:${q}:${c}`, 'AB'], w: [(p + q + c) * k], figure: draw.longestSide(p * k, q * k), a: n(c * k) })),
  'm10m4-t4-1': rule([6, 2, 2.25], until((r) => [r.int(3, 12), r.int(2, 8), r.int(5, 24) / 4], (p, q, c) => p !== q && p < 3.5 * q && q < 2 * p && whole((4 * p * c) / q) && calm(p + q, c + (p * c) / q, ((p + q + c + (p * c) / q) * 6) / 17)),
    (p, q, c) => ({ m: [...abc, 'M', 'AB', 'N', 'BC', 'MN\\parallel AC', eqs('BM', p), eqs('MA', q), eqs('NC', c), 'BN'], figure: draw.thales(p, q, c), a: n(fr(Math.round((4 * p * c) / q), 4)) })),
  'm10m4-t4-2': rule([20, 25, 15], until((r) => [r.int(8, 36), r.int(10, 40), r.int(5, 30)], (ab, ac, mn) => ab !== ac && mn >= 0.35 * ac && mn <= 0.75 * ac && whole((ab * mn) / ac) && calm(ab, ac, ((ab + ac) * 19) / 45)),
    (ab, ac, mn) => ({ m: [...abc, 'M\\in AB', 'N\\in BC', 'MN\\parallel AC', eqs('AB', ab), eqs('AC', ac), eqs('MN', mn), 'AM'], figure: draw.nested(ab, ac, mn), a: n(Math.round(ab - (ab * mn) / ac)) })),
  'm10m4-t4-3': rule([12, 8, 5], until((r) => [r.int(8, 24), r.int(4, 18), r.int(3, 12)], (ad, bc, ab) => bc >= 0.4 * ad && bc <= 0.75 * ad && whole((ab * ad) / (ad - bc)) && (ab * ad) / (ad - bc) <= 1.7 * ad && (ab * ad) / (ad - bc) >= 0.7 * ad),
    (ad, bc, ab) => ({ m: ['AB', 'DC', 'ABCD', 'BC\\parallel AD', 'E', eqs('AD', ad), eqs('BC', bc), eqs('AB', ab), 'AE'], figure: draw.trapezium(ad, bc, ab), a: n((ab * ad) / (ad - bc)) })),
  'm10m4-t4-4': rule([6, 12], until((r) => [r.int(6, 36), r.int(6, 40)], (h, c) => whole((h * c) / (h + c)) && h >= 0.4 * c && h <= 1.5 * c),
    (h, c) => ({ m: [...abc, eqs('AD', h), eqs('BC', c), 'KLNM', 'M', 'N', 'BC', 'K', 'AB', 'L', 'AC'], figure: draw.inscribedSquare(h, c), a: n((h * c) / (h + c)) })),
  'm10m4-t4-5': rule([2, 4, 5, 5], until((r) => [r.int(2, 6), r.int(3, 8), r.int(4, 9), r.int(2, 9)], (p, q, c) => p < q && q < c && p + q > c && gcd(gcd(p, q), c) === 1), (p, q, c, k) => ({ m: [`${p}:${q}:${c}`], w: [(p + q + c) * k], a: n(p * k) })),
  'm10m4-t4-6': rule([6, 1.6, 1.2], until((r) => [r.int(3, 8), r.int(8, 24) / 10, r.int(8, 24) / 10], (_, s, h) => s !== h), (k, s, h) => ({ w: [Number((k * s).toFixed(1)), s, h], a: n(dec(k * h)) })),
  'm10m4-t5-1': rule([14], (r) => [2 * r.int(3, 24)], (v) => ({ m: [...abc, eqs('AC', v), 'AM', 'CN', 'MN'], figure: draw.midline(v), a: n(v / 2) })),
  'm10m4-t5-2': rule([12], (r) => [3 * r.int(2, 15)], (v) => ({ m: [...abc, 'G', eqs('CM', v), 'CG'], figure: draw.centroid(v), a: n((2 * v) / 3) })),
  'm10m4-t5-3': rule([10, 7, 9], until((r) => [r.int(5, 20), r.int(5, 20), r.int(5, 20)], (p, q, c) => (p + q + c) % 2 === 0 && calm(p, q, c)), (p, q, c) => ({ w: [p, q, c], figure: draw.medial(p, q, c), a: n((p + q + c) / 2) })),
  'm10m4-t5-4': rule([6, 4, 6], until((r) => [r.int(2, 12), r.int(2, 12), r.int(4, 20)], (p, q, c) => p !== q && whole((c * p) / q) && calm(p + q, c, (c * p) / q)),
    (p, q, c) => ({ m: ['BK', ...abc, 'AC', eqs('AK', p), eqs('KC', q), eqs('BC', c), 'AB'], figure: draw.bisector(p, q, c), a: n((c * p) / q) })),
  'm10m4-t5-5': rule([6, 4, 10], until((r) => [r.int(4, 20), r.int(2, 12), r.int(6, 30)], (mn, nc, ac) => mn >= 0.35 * ac && mn <= 0.75 * ac && whole((mn * nc) / (ac - mn)) && calm(ac, (nc * ac) / (ac - mn), (ac + (nc * ac) / (ac - mn)) * 0.45)),
    (mn, nc, ac) => ({ m: [...abc, 'M\\in AB', 'N\\in BC', 'MN\\parallel AC', eqs('MN', mn), eqs('NC', nc), eqs('AC', ac), 'BN'], figure: draw.cutOff(mn, nc, ac), a: n((mn * nc) / (ac - mn)) })),
  'm10m4-t5-6': rule([30], (r) => [3 * r.int(3, 20)], (v) => ({ m: ['G', ...abc, 'MN\\parallel AB', 'AC', 'BC', eqs('AB', v), 'MN'], figure: draw.throughCentroid(v), a: n((2 * v) / 3) })),
  'm10m4-t5-7': rule([4], (r) => [r.int(2, 15)], (v) => ({ w: [v], figure: draw.medianLeg(v), a: n(surd(v, 3)) })),
  'm10m4-t6-1': rule([4, 9], until((r) => [r.int(2, 36), r.int(2, 36)], (p, q) => p !== q && whole(Math.sqrt(p * q)) && Math.max(p, q) <= 4.5 * Math.min(p, q)),
    (p, q) => ({ m: [...abc, '\\angle C=90°', 'CD', eqs('AD', p), eqs('DB', q), 'CD'], figure: draw.altitude(p, q, 'CD'), a: n(Math.sqrt(p * q)) })),
  'm10m4-t6-2': rule([9, 16], until((r) => [r.int(2, 36), r.int(2, 36)], (p, q) => whole(Math.sqrt(p * (p + q))) && Math.max(p, q) <= 4 * Math.min(p, q)),
    (p, q) => ({ m: [...abc, '\\angle C=90°', 'CD', eqs('AD', p), eqs('DB', q), 'AC'], figure: draw.altitude(p, q, 'AC'), a: n(Math.sqrt(p * (p + q))) })),
  'm10m4-t6-3': rule([5, 12], (r) => [...r.pick(LEGS)], (p, q) => ({ w: [p, q], figure: draw.legsAndCircle(p, q, 'in'), a: n((p + q - Math.hypot(p, q)) / 2) })),
  'm10m4-t6-4': rule([10, 24], until((r) => [...r.pick(LEGS)], (p, q) => Math.hypot(p, q) % 2 === 0), (p, q) => ({ w: [p, q], figure: draw.legsAndCircle(p, q, 'out'), a: n(Math.hypot(p, q) / 2) })),
  'm10m4-t6-5': rule([8, 5, 60, 7], (r) => [...r.pick(COSINES)], (ab, ac, v, bc) => ({ m: [...abc, eqs('AB', ab), eqs('AC', ac), ang('A', v), 'BC'], figure: draw.cosines(ab, ac, v), a: n(bc) })),
  'm10m4-t6-6': rule([45, 60, 2, 6, 3], (r) => [...r.pick(SINES), r.int(2, 8)], (p, q, step, root, k) => ({ m: [...abc, ang('A', p), ang('B', q), eqs('BC', step * k), 'AC'], figure: draw.sines(p, q, step * k), a: n(surd(k, root)) })),
  'm10m4-t6-7': rule([2], (r) => [r.int(1, 12)], (v) => ({ w: [v], figure: draw.equilateral(v), a: n(surd(6 * v, 3)) })),

  /* ---- grade 12, module 1: integration by parts ---- */
  'm12m1-t3-1': rule([0], (r) => [r.nz(-7, 9)], (c) => ({ m: [`\\int ${c ? `(x${sg(c)})` : 'x '}e^x\\,dx`, 'C'], a: anti(c === 1 ? 'xe^x' : `(x${sg(c - 1)})e^x`) })),
  'm12m1-t3-2': rule([0], (r) => [r.nz(-9, 9)], (c) => ({ m: [`\\int ${c ? `(x${sg(c)})` : 'x'}\\cos x\\,dx`, 'C'], a: anti(`${c ? `(x${sg(c)})` : 'x'}\\sin x+\\cos x`) })),
  'm12m1-t3-3': rule([1], (r) => [r.int(2, 12)], (k) => ({ m: [`\\int${k === 1 ? '' : ` ${k}`}\\ln x\\,dx`, 'C'], a: anti(`${co(k)}x\\ln x-${co(k)}x`) })),
  'm12m1-t3-4': rule([0], (r) => [r.nz(-9, 9)], (c) => ({ m: [`\\int ${c ? `(x${sg(c)})` : 'x'}\\sin x\\,dx`, 'C'], a: anti(`\\sin x-${c ? `(x${sg(c)})` : 'x'}\\cos x`) })),
  'm12m1-t3-5': rule([1], (r) => [r.int(2, 12)], (k) => ({ m: [`\\int ${co(k)}x\\ln x\\,dx`, 'C'], a: anti(k === 1 ? '\\frac{x^2\\ln x}{2}-\\frac{x^2}{4}' : `\\frac{${k}x^2\\ln x}{2}-\\frac{${k}x^2}{4}`) })),
}
