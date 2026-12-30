import type { MathAnswer, MathDiagnosis, MathItem, MathStepsItem } from '@/types'
import { type MathNode, argsOf, headOf, parseMath, tryParseMath, unwrap } from './parse'
import { assertEvaluable, evalSafe, freeSymbols } from './evaluate'
import { agrees, close, dedupe, expressionFormOk, findRoots, numberFormOk, sameNumberSet } from './compare'
import { intervalSetToLatex, parseIntervalSet, sameIntervalSet } from './intervals'

/**
 * Grading of math items. Deterministic and local: no language model, no server.
 *
 * Final answers ('math'):
 *   number         — a constant, equal in value AND written in final form (see numberFormOk);
 *   expression     — equivalent on the key's domain, optionally in a required form;
 *   roots          — the solution set of an equation ("x = 2 ∨ x = 3", "{2; 3}", "∅");
 *   interval       — the solution set of an inequality;
 *   antiderivative — differs from the key by a constant on the key's domain.
 *
 * Worked solutions ('mathSteps'): every line is checked, and the result names the FIRST line that
 * goes wrong — a lost root, an extra root that survives to the answer, a non-equivalent rewrite or
 * a wrong side computation. That is the diagnosis a teacher gives; a right final answer alone is
 * not enough to find it.
 */

export interface MathGrade {
  score: number
  answered: boolean
  diagnosis?: MathDiagnosis
}

const UNKNOWN = 'x'

/** Removes a leading "⇒", "⇔", "x∈", "S=", "Ответ:" that students put in front of a line. */
function stripLead(s: string): string {
  return s
    .trim()
    .replace(/^(\\Rightarrow|\\Leftrightarrow|\\implies|\\iff|=>|⇒|⇔)\s*/, '')
    .replace(/^(Ответ|Răspuns|Answer)\s*:\s*/i, '')
    .replace(/^S\s*=\s*/, '')
    .trim()
}

/** "55°", "8 см" → "55", "8": the unit is named in the task and never changes the number. */
function stripUnit(s: string): string {
  return s.replace(/(?<=[\d})])(?:\s|\\,|\\ )*(?:°|\^?\{?\\circ\}?|\\degree|см|cm|м|m)$/, '')
}

function keyNode(latex: string): MathNode {
  return parseMath(latex)
}

/* ------------------------------------------------------------ root lists */

/**
 * Spellings students use for a list of roots, rewritten to the plain one: "x1 = 2" → x_1,
 * "x = 2 и x = 3" → a list, "x = 1 ± √2" and "x_{1,2} = ±3" → both roots.
 */
function prepareRootList(input: string, variable: string): string {
  let s = stripLead(input)
    .replace(/(?<![\\a-zA-Zа-яА-Я])(и|și|şi)(?![а-яА-Яa-zA-Z]{2})/g, ';')
    .replace(/\\land(?![a-z])/g, ';')
  // "х" of a Russian keyboard counts as the variable x here as well.
  const v = variable === 'x' ? '[xх]' : variable
  s = s.replace(new RegExp(`(?<![\\\\a-zA-Z_])${v}(\\d)(?=\\s*=)`, 'g'), `${variable}_$1`)
  s = s.replace(new RegExp(`${v}_\\{1\\s*(?:\\{,\\}|,|;)\\s*2\\}`, 'g'), variable)
  if (!/\\pm(?![a-z])|±/.test(s)) return s
  return s
    .split(';')
    .flatMap((part) => {
      if (!/\\pm(?![a-z])|±/.test(part)) return [part]
      const plus = part.replace(/(^|[=({])\s*(?:\\pm(?![a-z])|±)/g, '$1').replace(/\\pm(?![a-z])|±/g, '+')
      return [plus, part.replace(/\\pm(?![a-z])|±/g, '-')]
    })
    .join(';')
}

/** "x = 2 ∨ x = 3", "x_1 = 2; x_2 = 3", "{2; 3}", "x ∈ {2; 3}", "∅" → numbers; undefined = not a root list. */
export function readRootList(input: string, variable = UNKNOWN): number[] | undefined {
  const s = prepareRootList(input, variable)
  if (/^(\\varnothing|\\emptyset|∅|\\\{\\\})$/.test(s.replace(/\s+/g, '')) || /нет\s*(корней|решений)|nu\s*are\s*(soluții|rădăcini)|no\s*(roots|solutions)/i.test(s)) {
    return []
  }
  const n = tryParseMath(s.replace(new RegExp(`^${variable}\\s*\\\\in\\s*`), ''))
  if (n === undefined) return undefined
  const values: number[] = []
  const visit = (x: MathNode): boolean => {
    x = unwrap(x)
    const h = headOf(x)
    if (h === 'Or' || h === 'Sequence' || h === 'Set' || h === 'List' || h === 'Delimiter' || h === 'Tuple') return argsOf(x).every(visit)
    if (h === 'Element') return visit(argsOf(x)[1]!)
    if (h === 'Equal') {
      const [l, r] = argsOf(x).map(unwrap)
      const name = typeof l === 'string' ? l : undefined
      if (!name || !(name === variable || name.startsWith(`${variable}_`))) return false
      if (freeSymbols(r!).size > 0) return false
      values.push(evalSafe(r!, {}))
      return true
    }
    if (freeSymbols(x).size === 0) {
      values.push(evalSafe(x, {}))
      return true
    }
    return false
  }
  if (!visit(n) || values.some((v) => !Number.isFinite(v))) return undefined
  return values
}

/** Constant nodes of a root list, for form checks ("x = log₂8" is not final). */
function rootListNodes(input: string, variable = UNKNOWN): MathNode[] {
  const n = tryParseMath(prepareRootList(input, variable).replace(new RegExp(`^${variable}\\s*\\\\in\\s*`), ''))
  const out: MathNode[] = []
  const visit = (x: MathNode) => {
    x = unwrap(x)
    const h = headOf(x)
    if (h === 'Or' || h === 'Sequence' || h === 'Set' || h === 'List' || h === 'Delimiter' || h === 'Tuple') argsOf(x).forEach(visit)
    else if (h === 'Element') visit(argsOf(x)[1]!)
    else if (h === 'Equal') out.push(argsOf(x)[1]!)
    else out.push(x)
  }
  if (n !== undefined) visit(n)
  return out
}

/* ------------------------------------------------------------ final answers */

export function gradeFinal(answer: MathAnswer, input: string): MathGrade {
  const raw = stripLead(input ?? '')
  if (!raw) return { score: 0, answered: false }
  const fail = (kind: MathDiagnosis['kind']): MathGrade => ({ score: 0, answered: true, diagnosis: { step: 0, kind } })
  try {
    switch (answer.kind) {
      case 'number': {
        const key = keyNode(answer.value)
        const st = tryParseMath(stripUnit(raw).replace(new RegExp(`^${UNKNOWN}\\s*=\\s*`), ''))
        if (st === undefined) return fail('unparsed')
        if (freeSymbols(st).size > 0) return fail('wrongAnswer')
        const v = evalSafe(st, {})
        if (!Number.isFinite(v) || !close(v, evalSafe(key, {}), 1e-9)) return fail('wrongAnswer')
        return numberFormOk(st, key) === 'ok' ? { score: 1, answered: true } : { score: 0.5, answered: true, diagnosis: { step: 0, kind: 'notSimplified' } }
      }
      case 'expression': {
        const key = keyNode(answer.value)
        const st = tryParseMath(raw)
        if (st === undefined) return fail('unparsed')
        try {
          assertEvaluable(st, freeSymbols(st))
        } catch {
          return fail('unparsed')
        }
        if (!agrees(key, st).ok) return fail('wrongAnswer')
        return expressionFormOk(st, key, answer.form ?? 'simplified')
          ? { score: 1, answered: true }
          : { score: 0.5, answered: true, diagnosis: { step: 0, kind: 'notSimplified' } }
      }
      case 'antiderivative': {
        const key = keyNode(answer.value)
        const st = tryParseMath(raw)
        if (st === undefined) return fail('unparsed')
        try {
          assertEvaluable(st, freeSymbols(st))
        } catch {
          return fail('unparsed')
        }
        const bind = { C: 0 }
        return agrees(key, st, { upToConstant: true, bind }).ok ? { score: 1, answered: true } : fail('wrongAnswer')
      }
      case 'roots': {
        const variable = answer.variable ?? UNKNOWN
        const got = readRootList(raw, variable)
        // A readable equation that is not solved is a missing answer, not an input problem.
        if (got === undefined) return fail(tryParseMath(raw) === undefined ? 'unparsed' : 'noFinalAnswer')
        const want = answer.values.map((v) => evalSafe(keyNode(v), {}))
        if (!sameNumberSet(got, want)) {
          const lost = want.find((w) => !got.some((g) => close(g, w, 1e-6)))
          return { score: 0, answered: true, diagnosis: { step: 0, kind: lost !== undefined ? 'lostRoot' : 'extraRoot' } }
        }
        // Every root must be written in final form, judged against the matching key value.
        const nodes = rootListNodes(raw, variable)
        const keyNodes = answer.values.map(keyNode)
        const allFinal = nodes.every((n) => {
          const v = evalSafe(n, {})
          const k = keyNodes.find((kn) => close(evalSafe(kn, {}), v, 1e-6))
          return k === undefined || numberFormOk(n, k) === 'ok'
        })
        return allFinal ? { score: 1, answered: true } : { score: 0.5, answered: true, diagnosis: { step: 0, kind: 'notSimplified' } }
      }
      case 'interval': {
        let got
        try {
          got = parseIntervalSet(raw, answer.variable ?? UNKNOWN)
        } catch {
          return fail('unparsed')
        }
        return sameIntervalSet(got, parseIntervalSet(answer.value, answer.variable ?? UNKNOWN)) ? { score: 1, answered: true } : fail('wrongAnswer')
      }
    }
  } catch {
    return fail('unparsed')
  }
}

/** LaTeX of the key, for "expected answer" feedback. */
export function answerLatex(answer: MathAnswer): string {
  switch (answer.kind) {
    case 'roots': {
      const v = answer.variable ?? UNKNOWN
      if (answer.values.length === 0) return '\\varnothing'
      if (answer.values.length === 1) return `${v}=${answer.values[0]}`
      return answer.values.map((x, i) => `${v}_{${i + 1}}=${x}`).join(';\\ ')
    }
    case 'interval':
      try {
        return intervalSetToLatex(parseIntervalSet(answer.value, answer.variable ?? UNKNOWN))
      } catch {
        return answer.value
      }
    case 'antiderivative':
      return /\+\s*C\s*$/.test(answer.value) ? answer.value : `${answer.value}+C`
    default:
      return answer.value
  }
}

export function gradeMathItem(item: MathItem, response: unknown): MathGrade {
  return gradeFinal(item.answer, typeof response === 'string' ? response : '')
}

/* ------------------------------------------------------------ worked solutions */

interface Line {
  index: number
  text: string
}

function equationSides(n: MathNode): [MathNode, MathNode] | undefined {
  n = unwrap(n)
  if (headOf(n) !== 'Equal') return undefined
  const a = argsOf(n)
  return a.length === 2 ? [a[0]!, a[1]!] : undefined
}

/**
 * Grades a worked solution. Lines are checked in order; the first faulty line is reported (1-based).
 *  - roots answers: each line is an equation in x, a root list, or a side computation ("D = 25 − 24 = 1").
 *    A line that no longer has a root of the original equation loses it (always an error). A line that
 *    gains a root is a consequence (squaring, clearing denominators): allowed, but if that root is still
 *    there in the final line, the line where it first appeared is the error.
 *  - expression / number answers: each line must be equivalent to the previous one; the last must also
 *    be in final form.
 * Score: 1 for a correct final line with no faulty line; up to 0.5 for correct steps before the first error.
 */
export function gradeMathSteps(item: MathStepsItem, response: unknown): MathGrade {
  const lines: Line[] = (Array.isArray(response) ? (response as unknown[]) : [])
    .map((x, i) => ({ index: i + 1, text: typeof x === 'string' ? stripLead(x) : '' }))
    .filter((l) => l.text !== '')
  if (lines.length === 0) return { score: 0, answered: false }
  const last = lines[lines.length - 1]!
  const partial = (goodLines: number) => Math.min(0.5, (0.5 * goodLines) / Math.max(1, lines.length))
  const at = (l: Line, kind: MathDiagnosis['kind'], value?: number): MathGrade => ({
    score: partial(l.index - 1),
    answered: true,
    diagnosis: { step: l.index, kind, ...(value !== undefined ? { value: String(Math.round(value * 1e6) / 1e6) } : {}) },
  })

  if (item.answer.kind === 'roots') {
    const variable = item.answer.variable ?? UNKNOWN
    const roots = item.answer.values.map((v) => evalSafe(keyNode(v), {}))
    const [lo, hi] = item.window ?? [-20, 20]
    const firstSeen = new Map<number, Line>()
    let lastSet: number[]
    for (const l of lines) {
      const list = readRootList(l.text, variable)
      const node = tryParseMath(l.text)
      if (list !== undefined && (node === undefined || !equationSides(node) || freeSymbols(equationSides(node)![1]).size === 0)) {
        // A root list.
        const lost = roots.find((r) => !list.some((g) => close(g, r, 1e-6)))
        if (lost !== undefined) return at(l, 'lostRoot', lost)
        lastSet = dedupe(list)
      } else {
        if (node === undefined) return at(l, 'unparsed')
        const syms = freeSymbols(node)
        if (!syms.has(variable)) {
          // Side computation: every side of the chain that has no unknowns must agree.
          const sides = headOf(unwrap(node)) === 'Equal' ? argsOf(unwrap(node)) : []
          const consts = sides.filter((s) => freeSymbols(s).size === 0).map((s) => evalSafe(s, {}))
          if (consts.length >= 2 && consts.some((c) => !close(c, consts[0]!, 1e-9))) return at(l, 'wrongComputation')
          continue
        }
        // A substitution ("t = 2^x") or a line in other unknowns: auxiliary, not checked against the roots.
        if (syms.size > 1) continue
        // One equation, or a disjunction of them ("2^x = 1 ∨ 2^x = 2", after a substitution).
        const top = unwrap(node)
        const parts = headOf(top) === 'Or' ? argsOf(top).map(equationSides) : [equationSides(node)]
        if (parts.some((x) => !x) || syms.size !== 1) return at(l, 'unparsed')
        const fns = (parts as [MathNode, MathNode][]).map(([L, R]) => ({
          h: (x: number) => evalSafe(L, { [variable]: x }) - evalSafe(R, { [variable]: x }),
          scale: (x: number) => Math.max(1, Math.abs(evalSafe(L, { [variable]: x }))),
        }))
        const holds = (r: number) =>
          fns.some(({ h, scale }) => {
            const v = h(r)
            return Number.isFinite(v) && Math.abs(v) < 1e-7 * scale(r)
          })
        const lost = roots.find((r) => !holds(r))
        if (lost !== undefined) return at(l, 'lostRoot', lost)
        lastSet = dedupe([...fns.flatMap(({ h }) => findRoots(h, lo, hi)), ...roots.filter(holds)])
      }
      for (const x of lastSet) {
        if (!roots.some((r) => close(r, x, 1e-6)) && ![...firstSeen.keys()].some((k) => close(k, x, 1e-6))) firstSeen.set(x, l)
      }
    }
    const final = readRootList(last.text, variable)
    if (final === undefined) return { score: partial(lines.length), answered: true, diagnosis: { step: last.index, kind: 'noFinalAnswer' } }
    const extra = final.find((x) => !roots.some((r) => close(r, x, 1e-6)))
    if (extra !== undefined) {
      const where = [...firstSeen.entries()].find(([k]) => close(k, extra, 1e-6))?.[1] ?? last
      return at(where, 'extraRoot', extra)
    }
    const fin = gradeFinal(item.answer, last.text)
    return fin.score === 1 ? { score: 1, answered: true } : { ...fin, diagnosis: fin.diagnosis && { ...fin.diagnosis, step: last.index } }
  }

  // Expression / number chains, starting from the task itself.
  let prev = tryParseMath(item.start)
  if (prev === undefined) return { score: 0, answered: true, diagnosis: { step: 0, kind: 'unparsed' } }
  for (const l of lines) {
    const node = tryParseMath(l.text.replace(/^=\s*/, ''))
    if (node === undefined) return at(l, 'unparsed')
    // "a = b = c" chains: compare each side to the previous expression.
    const parts = headOf(unwrap(node)) === 'Equal' ? argsOf(unwrap(node)) : [node]
    for (const p of parts) {
      if (!agrees(prev, p).ok) return at(l, 'notEquivalent')
      prev = p
    }
  }
  const lastNode = tryParseMath(last.text.replace(/^=\s*/, ''))!
  const lastExpr = headOf(unwrap(lastNode)) === 'Equal' ? argsOf(unwrap(lastNode)).at(-1)! : lastNode
  const key = keyNode(item.answer.kind === 'number' || item.answer.kind === 'expression' ? item.answer.value : '0')
  if (!agrees(key, lastExpr).ok) return at(last, 'notEquivalent')
  const formOk =
    item.answer.kind === 'number'
      ? freeSymbols(lastExpr).size === 0 && numberFormOk(lastExpr, key) === 'ok'
      : expressionFormOk(lastExpr, key, item.answer.kind === 'expression' ? (item.answer.form ?? 'simplified') : 'simplified')
  return formOk ? { score: 1, answered: true } : { score: 0.5, answered: true, diagnosis: { step: last.index, kind: 'notSimplified' } }
}
