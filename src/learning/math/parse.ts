/**
 * LaTeX → expression tree for math answers.
 *
 * Parsing is done by the standalone LaTeX reader of the CortexJS Compute Engine
 * (`@cortex-js/compute-engine/latex-syntax`), the same notation MathLive produces. Only the reader
 * is used, never the symbolic engine: the result is NOT canonicalised, so the tree keeps the form
 * the student wrote ("\frac{6}{2}" stays a division). That is what lets the grader tell a
 * simplified answer from a re-typed task (see form.ts).
 *
 * The reader is loaded on demand (`loadMathParser`) so the main bundle stays small; grading a math
 * item before it has loaded reports the item as unparsed rather than guessing.
 */

/** Normalised tree: numbers, symbol names, or [head, ...args]. */
export type MathNode = number | string | MathNode[]

export class MathParseError extends Error {}

type RawParse = (latex: string) => unknown
let rawParse: RawParse | undefined
let loading: Promise<void> | undefined

/** Loads the LaTeX reader once. Safe to call many times. */
export function loadMathParser(): Promise<void> {
  loading ??= import('@cortex-js/compute-engine/latex-syntax').then((m) => {
    rawParse = (s) => m.parse(s)
  })
  return loading
}

export const mathParserReady = (): boolean => rawParse !== undefined

/** Longest input the grader accepts; longer strings are treated as unparsed. */
export const MAX_INPUT = 400

const FUNCS = ['arcsin', 'arccos', 'arctan', 'arcctg', 'arctg', 'sin', 'cos', 'tan', 'cot', 'ctg', 'tg', 'ln', 'lg', 'log', 'sqrt', 'exp']

/** Letters of a Russian keyboard that look like the Latin ones used in formulas: "х = 2" means x = 2. */
const LOOKALIKES: Record<string, string> = { х: 'x', Х: 'X', с: 'c', С: 'C', е: 'e', а: 'a', о: 'o', у: 'y', р: 'p', к: 'k' }
const CYRILLIC_LOOKALIKE = new RegExp(`[${Object.keys(LOOKALIKES).join('')}]`, 'g')

/**
 * Makes student input readable by the LaTeX reader: decimal comma, Russian trig names,
 * plain-text function names typed without a backslash, unicode operators.
 */
export function normalizeLatex(input: string): string {
  let s = input.normalize('NFC').trim()
  s = s.replace(/или|sau/g, '\\lor ') // MathLive drops the spaces around words
  s = s.replace(CYRILLIC_LOOKALIKE, (c) => LOOKALIKES[c]!)
  s = s.replace(/\{,\}/g, '.') // MathLive's decimal comma
  // MathLive spells some delimiters as commands.
  s = s.replace(/\\lbrack(?![a-z])/g, '[').replace(/\\rbrack(?![a-z])/g, ']')
  s = s.replace(/\\lparen(?![a-z])/g, '(').replace(/\\rparen(?![a-z])/g, ')')
  s = s.replace(/\\lbrace(?![a-z])/g, '\\{').replace(/\\rbrace(?![a-z])/g, '\\}')
  s = s.replace(/(\d),(\d)/g, '$1.$2') // typed decimal comma
  s = s.replace(/\\operatorname\{\\mathrm\{([a-z]+)\}\}/g, '\\$1 ')
  s = s.replace(/\\operatorname\{([a-z]+)\}/g, '\\$1 ')
  s = s.replace(/\\surd(?![a-z])/g, '\\sqrt ') // what MathLive makes of a pasted "√"
  s = s.replace(/\\log_\{_\{?([^{}]+)\}?\}/g, '\\log_{$1}') // "log" already opens the base; "_" typed again
  s = s.replace(/\\mathrm\{e\}/g, 'e')
  s = s.replace(/\\[dt]frac/g, '\\frac')
  s = s.replace(/[−–]/g, '-').replace(/[·×]/g, '\\cdot ').replace(/\\times/g, '\\cdot ')
  s = s.replace(/π/g, '\\pi ').replace(/∞/g, '\\infty ').replace(/√/g, '\\sqrt ')
  s = s.replace(/\*\*/g, '^').replace(/\*/g, '\\cdot ')
  s = s.replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/≠/g, '\\ne ')
  s = s.replace(/∪/g, '\\cup ').replace(/∅/g, '\\varnothing ')
  // Plain function names → commands (only where not already a command).
  for (const f of FUNCS) s = s.replace(new RegExp(`(?<![\\\\a-zA-Z])${f}(?![a-zA-Z])`, 'g'), `\\${f}`)
  s = s.replace(/(?<![\\a-zA-Z])pi(?![a-zA-Z])/g, '\\pi ')
  // Russian notation → the reader's commands.
  s = s.replace(/\\arctg(?![a-z])/g, '\\arctan').replace(/\\arcctg(?![a-z])/g, '\\operatorname{arccot}')
  s = s.replace(/\\tg(?![a-z])/g, '\\tan').replace(/\\ctg(?![a-z])/g, '\\cot')
  s = s.replace(/\\sqrt\s*\(([^()]*)\)/g, '\\sqrt{$1}')
  return s
}

const CONST_SYMBOLS: Record<string, string> = { ExponentialE: 'e', ImaginaryUnit: 'ImaginaryUnit' }

function toNode(raw: unknown): MathNode {
  if (typeof raw === 'number') return raw
  if (typeof raw === 'string') {
    if (raw.startsWith("'")) throw new MathParseError(`string literal ${raw}`)
    return CONST_SYMBOLS[raw] ?? raw
  }
  if (Array.isArray(raw)) {
    const [head, ...args] = raw
    if (typeof head !== 'string') throw new MathParseError('non-symbol head')
    if (head === 'Error') throw new MathParseError('syntax error')
    // ["Delimiter", body, "'…'"] — keep only the body; delimiter strings are presentation.
    if (head === 'Delimiter') return ['Delimiter', toNode(args[0] ?? ['Sequence'])]
    return [head, ...args.map(toNode)]
  }
  if (raw && typeof raw === 'object') {
    const o = raw as Record<string, unknown>
    if ('num' in o) {
      const n = Number(String(o.num).replace(/^\+/, ''))
      if (!Number.isFinite(n)) throw new MathParseError(`number ${String(o.num)}`)
      return n
    }
    if ('sym' in o) return toNode(o.sym)
    if ('fn' in o) return toNode(o.fn)
    if ('str' in o) throw new MathParseError('string literal')
  }
  throw new MathParseError('unknown node')
}

/** Parses LaTeX (or plain typed math) into a tree. Throws MathParseError when it cannot. */
export function parseMath(input: string): MathNode {
  if (!rawParse) throw new MathParseError('parser not loaded')
  if (!input.trim() || input.length > MAX_INPUT) throw new MathParseError('empty or too long')
  const latex = normalizeLatex(input)
  if (/[\u0400-\u04FF]/.test(latex)) throw new MathParseError('Cyrillic text')
  return toNode(rawParse(latex))
}

/** parseMath that returns undefined instead of throwing. */
export function tryParseMath(input: string): MathNode | undefined {
  try {
    return parseMath(input)
  } catch {
    return undefined
  }
}

/** Removes grouping parentheses and one-element sequences. */
export function unwrap(n: MathNode): MathNode {
  while (Array.isArray(n) && (n[0] === 'Delimiter' || n[0] === 'Sequence') && n.length === 2) n = n[1]!
  return n
}

export const headOf = (n: MathNode): string | undefined => (Array.isArray(n) ? (n[0] as string) : undefined)
export const argsOf = (n: MathNode): MathNode[] => (Array.isArray(n) ? (n.slice(1) as MathNode[]) : [])
