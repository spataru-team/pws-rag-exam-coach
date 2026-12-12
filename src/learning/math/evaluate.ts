import { type MathNode, argsOf, headOf } from './parse'

/**
 * Real-valued evaluation of an expression tree at given variable values.
 *
 * Domain rules follow the Moldovan lyceum course: even roots and logarithms only of admissible
 * arguments, a^(p/q) only for a > 0 (non-integer exponent), division by zero undefined. Any point
 * outside the domain evaluates to NaN — the equivalence checks rely on that to compare domains.
 * Structures the course does not use (complex numbers, matrices, …) throw UnsupportedMath.
 */
export class UnsupportedMath extends Error {}

export type Env = Record<string, number>

const CONSTANTS: Record<string, number> = {
  Pi: Math.PI,
  e: Math.E,
  PositiveInfinity: Infinity,
  NegativeInfinity: -Infinity,
  Half: 0.5,
}

/** Names that are constants, not unknowns. */
export const isConstantSymbol = (s: string): boolean => s in CONSTANTS

const EPS = 1e-12

function realPow(a: number, b: number): number {
  if (a === 0 && b <= 0) return NaN
  if (a < 0 && !Number.isInteger(b)) return NaN
  return Math.pow(a, b)
}

function root(a: number, n: number): number {
  if (!Number.isInteger(n) || n < 2) return NaN
  if (a < 0) return n % 2 === 1 ? -Math.pow(-a, 1 / n) : NaN
  return Math.pow(a, 1 / n)
}

function log(a: number, base: number): number {
  if (!(a > 0) || !(base > 0) || Math.abs(base - 1) < EPS) return NaN
  return Math.log(a) / Math.log(base)
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

export function evaluate(n: MathNode, env: Env = {}): number {
  if (typeof n === 'number') return n
  if (typeof n === 'string') {
    if (n in env) return env[n]!
    if (n in CONSTANTS) return CONSTANTS[n]!
    throw new UnsupportedMath(`unbound symbol ${n}`)
  }
  const head = headOf(n)!
  const a = argsOf(n)
  const ev = (i: number) => evaluate(a[i]!, env)
  switch (head) {
    case 'Add':
      return a.reduce<number>((s, x) => s + evaluate(x, env), 0)
    case 'Subtract':
      return a.length === 1 ? -ev(0) : ev(0) - a.slice(1).reduce<number>((s, x) => s + evaluate(x, env), 0)
    case 'Negate':
      return -ev(0)
    case 'Multiply':
    case 'InvisibleOperator':
      return a.reduce<number>((p, x) => p * evaluate(x, env), 1)
    case 'Divide':
    case 'Rational': {
      const d = ev(1)
      return Math.abs(d) < EPS ? NaN : ev(0) / d
    }
    case 'Power':
      return realPow(ev(0), ev(1))
    case 'Square':
      return ev(0) ** 2
    case 'Sqrt': {
      const x = ev(0)
      return x < 0 ? (x > -EPS ? 0 : NaN) : Math.sqrt(x)
    }
    case 'Root':
      return root(ev(0), ev(1))
    case 'Exp':
      return Math.exp(ev(0))
    case 'Ln':
      return log(ev(0), Math.E)
    case 'Lg':
      return log(ev(0), 10)
    case 'Lb':
      return log(ev(0), 2)
    case 'Log':
      return log(ev(0), a.length > 1 ? ev(1) : 10)
    case 'Abs':
      return Math.abs(ev(0))
    case 'Sin':
      return Math.sin(ev(0))
    case 'Cos':
      return Math.cos(ev(0))
    case 'Tan': {
      const x = ev(0)
      return Math.abs(Math.cos(x)) < 1e-10 ? NaN : Math.tan(x)
    }
    case 'Cot': {
      const x = ev(0)
      return Math.abs(Math.sin(x)) < 1e-10 ? NaN : Math.cos(x) / Math.sin(x)
    }
    case 'Arcsin': {
      const x = ev(0)
      return Math.abs(x) > 1 ? NaN : Math.asin(x)
    }
    case 'Arccos': {
      const x = ev(0)
      return Math.abs(x) > 1 ? NaN : Math.acos(x)
    }
    case 'Arctan':
      return Math.atan(ev(0))
    case 'Arccot':
      return Math.PI / 2 - Math.atan(ev(0))
    case 'Factorial':
      return factorial(ev(0))
    case 'Delimiter':
    case 'Sequence':
      if (a.length !== 1) throw new UnsupportedMath(`${head} of ${a.length}`)
      return ev(0)
    default:
      throw new UnsupportedMath(`unsupported ${head}`)
  }
}

/** Evaluates, turning unsupported structure into NaN as well (for sampling loops). */
export function evalSafe(n: MathNode, env: Env): number {
  try {
    return evaluate(n, env)
  } catch {
    return NaN
  }
}

/** Free symbols (unknowns) of an expression. */
export function freeSymbols(n: MathNode, out = new Set<string>()): Set<string> {
  if (typeof n === 'string') {
    if (!isConstantSymbol(n)) out.add(n)
  } else if (Array.isArray(n)) {
    for (const x of argsOf(n)) freeSymbols(x, out)
  }
  return out
}

/** Throws UnsupportedMath if the tree contains anything evaluate() cannot handle. */
export function assertEvaluable(n: MathNode, vars: Iterable<string>): void {
  const env: Env = {}
  for (const v of vars) env[v] = 0.5
  // Only structure matters: a NaN at this point is fine, a throw is not.
  evaluate(n, env)
}

/** All heads used in the tree (for form checks). */
export function headsOf(n: MathNode, out = new Set<string>()): Set<string> {
  if (Array.isArray(n)) {
    out.add(n[0] as string)
    for (const x of argsOf(n)) headsOf(x, out)
  }
  return out
}

/** Number of nodes (for "is this simpler?" checks). */
export function sizeOf(n: MathNode): number {
  return Array.isArray(n) ? argsOf(n).reduce<number>((s, x) => s + sizeOf(x), 1) : 1
}
