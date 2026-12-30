import type { QuickItem, QuickResponse, QuickResult } from '@/types'
import { normalizeForMatch } from './baremGrader'
import { getMap } from '@/data/maps'
import { answerLatex, gradeMathItem, gradeMathSteps } from './math/grade'
import { mathParserReady, tryParseMath } from './math/parse'

/** Letter shown for the i-th region of a hotspot item. */
export const regionLetter = (i: number) => String.fromCharCode(65 + i)

/** Strict text comparison: case and spacing only; Romanian cedilla letters unified. */
function normalizeStrict(s: string): string {
  return s
    .normalize('NFC')
    .replace(/ş/g, 'ș').replace(/Ş/g, 'Ș').replace(/ţ/g, 'ț').replace(/Ţ/g, 'Ț')
    .trim()
    .toLowerCase()
    .replace(/[.,;:!?„“”"«»()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function textMatches(answer: string | undefined, accepted: string[], strict: boolean | undefined): boolean {
  if (!answer || !answer.trim()) return false
  const norm = strict ? normalizeStrict : normalizeForMatch
  const a = norm(answer)
  return accepted.some((x) => norm(x) === a)
}

const isNum = (x: unknown): x is number => typeof x === 'number'
const numArr = (r: QuickResponse): number[] => (Array.isArray(r) ? (r as unknown[]).filter(isNum) : [])
const strArr = (r: QuickResponse): string[] => (Array.isArray(r) ? (r as unknown[]).map((x) => (typeof x === 'string' ? x : '')) : [])

/** Grades one quick item deterministically. Partial credit where the type allows it. */
export function gradeQuickItem(item: QuickItem, response: QuickResponse): QuickResult {
  let score = 0
  let answered = response !== undefined && !(Array.isArray(response) && response.length === 0) && response !== ''
  let expected = ''

  switch (item.type) {
    case 'mcq': {
      score = response === item.correct ? 1 : 0
      expected = item.options[item.correct] ?? ''
      break
    }
    case 'hotspot': {
      score = response === item.correct ? 1 : 0
      const region = getMap(item.mapId)?.regions.find((r) => r.id === item.regions[item.correct])
      const name = region ? (region.name[item.lang] ?? region.name.en ?? region.id) : ''
      expected = `${regionLetter(item.correct)} — ${name}`
      break
    }
    case 'multi': {
      const picked = new Set(numArr(response))
      const right = item.correct.filter((i) => picked.has(i)).length
      const wrong = [...picked].filter((i) => !item.correct.includes(i)).length
      score = Math.max(0, (right - wrong) / item.correct.length)
      expected = item.correct.map((i) => item.options[i]).join('; ')
      break
    }
    case 'match': {
      const r = numArr(response)
      const ok = item.pairs.filter((p, i) => r[i] === p).length
      score = ok / item.pairs.length
      expected = item.left.map((l, i) => `${l} — ${item.right[item.pairs[i]!]}`).join('; ')
      break
    }
    case 'order': {
      const r = numArr(response)
      const ok = item.items.filter((_, pos) => r[pos] === pos).length
      score = ok / item.items.length
      expected = item.items.join(' → ')
      break
    }
    case 'cloze': {
      const r = strArr(response)
      answered = r.some((x) => x.trim() !== '')
      const ok = item.blanks.filter((b, i) => textMatches(r[i], b.accepted, item.strictDiacritics)).length
      score = ok / item.blanks.length
      expected = item.blanks.map((b) => b.accepted[0]).join(', ')
      break
    }
    case 'short': {
      const r = typeof response === 'string' ? response : ''
      answered = r.trim() !== ''
      score = textMatches(r, item.accepted, item.strictDiacritics) ? 1 : 0
      expected = item.accepted[0] ?? ''
      break
    }
    case 'math':
    case 'mathSteps': {
      const g = item.type === 'math' ? gradeMathItem(item, response) : gradeMathSteps(item, response)
      expected = answerLatex(item.answer)
      return { itemId: item.id, score: g.score, correct: g.score === 1, answered: g.answered, expected, ...(g.diagnosis ? { diagnosis: g.diagnosis } : {}) }
    }
  }
  return { itemId: item.id, score, correct: score === 1, answered, expected }
}

const GAP = '___'

/** Structural problems of one item; empty = valid. Run over the whole bank in CI. */
export function validateQuickItem(item: QuickItem): string[] {
  const p: string[] = []
  if (!item.id) p.push('id missing')
  if (!item.prompt?.trim()) p.push('prompt missing')
  if (!item.source || (!((item.source.page ?? 0) > 0) && !(item.source.page === undefined && item.source.ref))) p.push('source.page missing')
  const dupes = (xs: string[]) => new Set(xs.map((x) => x.trim().toLowerCase())).size !== xs.length
  switch (item.type) {
    case 'mcq':
      if (item.options.length < 2) p.push('mcq needs at least 2 options')
      if (!(item.correct >= 0 && item.correct < item.options.length)) p.push('mcq.correct out of range')
      if (dupes(item.options)) p.push('duplicate options')
      break
    case 'multi':
      if (item.correct.length === 0) p.push('multi.correct empty')
      if (item.correct.some((i) => !(i >= 0 && i < item.options.length))) p.push('multi.correct out of range')
      if (item.correct.length >= item.options.length) p.push('multi: every option is correct')
      if (dupes(item.options)) p.push('duplicate options')
      break
    case 'match':
      if (item.left.length < 2) p.push('match needs at least 2 pairs')
      if (item.pairs.length !== item.left.length) p.push('match.pairs length differs from left')
      if (new Set(item.pairs).size !== item.pairs.length) p.push('match.pairs not unique')
      if (item.pairs.some((i) => !(i >= 0 && i < item.right.length))) p.push('match.pairs out of range')
      if (dupes(item.right) || dupes(item.left)) p.push('duplicate options')
      break
    case 'order':
      if (item.items.length < 3) p.push('order needs at least 3 items')
      if (dupes(item.items)) p.push('duplicate options')
      break
    case 'cloze': {
      const gaps = item.text.split(GAP).length - 1
      if (gaps !== item.blanks.length) p.push(`cloze: ${gaps} gaps but ${item.blanks.length} blanks`)
      if (item.blanks.some((b) => b.accepted.length === 0)) p.push('cloze blank without accepted answers')
      break
    }
    case 'short':
      if (item.accepted.length === 0) p.push('short.accepted empty')
      break
    case 'hotspot': {
      const map = getMap(item.mapId)
      if (!map) {
        p.push(`hotspot: unknown map ${item.mapId}`)
        break
      }
      if (item.regions.length < 2) p.push('hotspot needs at least 2 regions')
      if (new Set(item.regions).size !== item.regions.length) p.push('hotspot: duplicate regions')
      for (const id of item.regions) if (!map.regions.some((r) => r.id === id)) p.push(`hotspot: unknown region ${id}`)
      if (!(item.correct >= 0 && item.correct < item.regions.length)) p.push('hotspot.correct out of range')
      break
    }
    case 'math':
    case 'mathSteps': {
      const a = item.answer
      const keys = a.kind === 'roots' ? [...a.values] : [a.value]
      if (item.type === 'mathSteps') keys.push(item.start)
      if (keys.some((k) => !k.trim())) p.push('math: empty key')
      // Keys must parse once the LaTeX reader is loaded (CI loads it before validating).
      if (mathParserReady() && a.kind !== 'interval' && keys.some((k) => tryParseMath(k) === undefined)) p.push('math: key does not parse')
      break
    }
  }
  return p
}

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** Deterministic shuffle of 0..n-1 for a seed (item id), never returning the solved order. */
export function orderShuffle(n: number, seed: string): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  let h = hash(seed)
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0
    const j = h % (i + 1)
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  if (n > 1 && a.every((x, i) => x === i)) [a[0], a[1]] = [a[1]!, a[0]!]
  return a
}
