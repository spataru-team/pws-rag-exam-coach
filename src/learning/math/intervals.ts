import { normalizeLatex, parseMath, unwrap, headOf, argsOf, type MathNode } from './parse'
import { evaluate, freeSymbols } from './evaluate'
import { close } from './compare'

/**
 * Solution sets of inequalities: unions of intervals. Read from interval notation as taught in
 * Moldova — "(2; +∞)", "[1; 3) ∪ (5; +∞)", also "]2; 5[" for open ends, "{2}" for a single point,
 * "∅" and "ℝ" — or from inequalities ("x > 2", "−1 < x ≤ 3", "x < 1 ∨ x > 3").
 */
export interface Interval {
  lo: number
  hi: number
  loClosed: boolean
  hiClosed: boolean
}

export type IntervalSet = Interval[]

function endpoint(s: string): number {
  const t = s.replace(/\s+/g, '')
  if (/^\+?\\infty$/.test(t)) return Infinity
  if (/^-\\infty$/.test(t)) return -Infinity
  const n = parseMath(t)
  if (freeSymbols(n).size > 0) throw new Error('endpoint has a variable')
  const v = evaluate(n)
  if (Number.isNaN(v)) throw new Error('endpoint undefined')
  return v
}

function parsePart(part: string): IntervalSet {
  const p = part.trim()
  if (/^\\(varnothing|emptyset)$/.test(p) || p === '\\{\\}') return []
  if (/^(\\mathbb\{R\}|R|ℝ)$/.test(p)) return [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }]
  const set = /^\\\{(.*)\\\}$/.exec(p)
  if (set) {
    return set[1]!.split(';').filter((x) => x.trim()).map((x) => {
      const v = endpoint(x)
      return { lo: v, hi: v, loClosed: true, hiClosed: true }
    })
  }
  const m = /^([[(\]])(.*);(.*)([\])[])$/.exec(p)
  if (!m) throw new Error(`not an interval: ${p}`)
  const lo = endpoint(m[2]!)
  const hi = endpoint(m[3]!)
  if (!(lo <= hi)) throw new Error('empty or reversed interval')
  return [{ lo, hi, loClosed: m[1] === '[' && Number.isFinite(lo), hiClosed: m[4] === ']' && Number.isFinite(hi) }]
}

const REL = new Set(['Less', 'LessEqual', 'Greater', 'GreaterEqual'])

function relationToSet(n: MathNode, variable: string): IntervalSet {
  n = unwrap(n)
  const h = headOf(n)
  if (h === 'Or') return argsOf(n).flatMap((x) => relationToSet(x, variable))
  if (h === 'And') return argsOf(n).map((x) => relationToSet(x, variable)).reduce(intersect)
  if (!h || !REL.has(h)) throw new Error('not an inequality')
  const terms = argsOf(n)
  // A chain a < b < c is a conjunction of neighbouring pairs.
  let acc: IntervalSet = [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }]
  for (let i = 0; i + 1 < terms.length; i++) acc = intersect(acc, pairToSet(h, terms[i]!, terms[i + 1]!, variable))
  return acc
}

function pairToSet(h: string, a: MathNode, b: MathNode, variable: string): IntervalSet {
  const aIsVar = unwrap(a) === variable
  const bIsVar = unwrap(b) === variable
  if (aIsVar === bIsVar) throw new Error('relation must compare the variable with a number')
  const c = evaluate(aIsVar ? b : a)
  // Normalise to "variable REL c".
  let rel = h
  if (!aIsVar) rel = { Less: 'Greater', LessEqual: 'GreaterEqual', Greater: 'Less', GreaterEqual: 'LessEqual' }[h]!
  switch (rel) {
    case 'Less': return [{ lo: -Infinity, hi: c, loClosed: false, hiClosed: false }]
    case 'LessEqual': return [{ lo: -Infinity, hi: c, loClosed: false, hiClosed: true }]
    case 'Greater': return [{ lo: c, hi: Infinity, loClosed: false, hiClosed: false }]
    default: return [{ lo: c, hi: Infinity, loClosed: true, hiClosed: false }]
  }
}

function intersect(a: IntervalSet, b: IntervalSet): IntervalSet {
  const out: IntervalSet = []
  for (const x of a) {
    for (const y of b) {
      const lo = Math.max(x.lo, y.lo)
      const hi = Math.min(x.hi, y.hi)
      const loClosed = x.lo === y.lo ? x.loClosed && y.loClosed : x.lo > y.lo ? x.loClosed : y.loClosed
      const hiClosed = x.hi === y.hi ? x.hiClosed && y.hiClosed : x.hi < y.hi ? x.hiClosed : y.hiClosed
      if (lo < hi || (lo === hi && loClosed && hiClosed)) out.push({ lo, hi, loClosed, hiClosed })
    }
  }
  return normalizeSet(out)
}

/** Sorts and merges overlapping or touching intervals. */
export function normalizeSet(set: IntervalSet): IntervalSet {
  const s = [...set].sort((a, b) => a.lo - b.lo || Number(b.loClosed) - Number(a.loClosed))
  const out: IntervalSet = []
  for (const cur of s) {
    const last = out[out.length - 1]
    if (last && (cur.lo < last.hi || (close(cur.lo, last.hi) && (cur.loClosed || last.hiClosed)))) {
      if (close(cur.hi, last.hi)) last.hiClosed = last.hiClosed || cur.hiClosed
      else if (cur.hi > last.hi) {
        last.hi = cur.hi
        last.hiClosed = cur.hiClosed
      }
    } else out.push({ ...cur })
  }
  return out
}

/** Reads a solution set from interval notation or from inequalities in `variable`. */
export function parseIntervalSet(input: string, variable = 'x'): IntervalSet {
  const spaced = normalizeLatex(input).replace(/\\left|\\right/g, '').trim()
  // Inequalities go to the LaTeX reader with their spaces ("x\le 3" must not become "x\le3"-style commands).
  if (/\\(le|ge|leq|geq|lt|gt)(?![a-z])|[<>]/.test(spaced)) return normalizeSet(relationToSet(parseMath(spaced), variable))
  let s = spaced.replace(/\s+/g, '')
  s = s.replace(new RegExp(`^${variable}\\\\in`), '').replace(/^S=/, '')
  return normalizeSet(s.split(/\\cup|\\lor|U/).flatMap(parsePart))
}

export function sameIntervalSet(a: IntervalSet, b: IntervalSet): boolean {
  const x = normalizeSet(a)
  const y = normalizeSet(b)
  return (
    x.length === y.length &&
    x.every((i, k) => {
      const j = y[k]!
      const endsMatch = close(i.lo, j.lo, 1e-9) && close(i.hi, j.hi, 1e-9)
      const loOk = !Number.isFinite(i.lo) || i.loClosed === j.loClosed
      const hiOk = !Number.isFinite(i.hi) || i.hiClosed === j.hiClosed
      return endsMatch && loOk && hiOk
    })
  )
}

/** Human-readable LaTeX of a set, for feedback. */
export function intervalSetToLatex(set: IntervalSet): string {
  if (set.length === 0) return '\\varnothing'
  const num = (v: number) => (v === Infinity ? '+\\infty' : v === -Infinity ? '-\\infty' : String(Math.round(v * 1e6) / 1e6))
  return set
    .map((i) => (i.lo === i.hi ? `\\{${num(i.lo)}\\}` : `${i.loClosed ? '[' : '('}${num(i.lo)};${num(i.hi)}${i.hiClosed ? ']' : ')'}`))
    .join('\\cup ')
}
