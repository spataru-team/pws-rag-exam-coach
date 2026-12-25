import type { Chunk } from '@/types'

/**
 * Script-level language guess for a query: Cyrillic letters → 'cyrl', Latin →
 * 'latn'. Only the script matters here — BM25 can't match a Cyrillic query
 * against a Latin-script corpus (or the reverse) no matter what, while ro vs en
 * share an alphabet and still overlap on names, dates and loanwords.
 */
export type Script = 'cyrl' | 'latn'

export function detectScript(text: string): Script | undefined {
  let cyr = 0
  let lat = 0
  for (const ch of text) {
    if (/\p{Script=Cyrillic}/u.test(ch)) cyr++
    else if (/\p{Script=Latin}/u.test(ch)) lat++
  }
  if (cyr + lat === 0) return undefined
  return cyr >= lat ? 'cyrl' : 'latn'
}

const SCRIPT_OF_LANGUAGE: Record<string, Script> = { ru: 'cyrl', ro: 'latn', en: 'latn' }

/** Majority script of the candidate chunks, by their declared `language`. */
export function corpusScript(candidates: Chunk[]): Script | undefined {
  let cyr = 0
  let lat = 0
  for (const c of candidates) {
    const s = SCRIPT_OF_LANGUAGE[c.language]
    if (s === 'cyrl') cyr++
    else if (s === 'latn') lat++
  }
  if (cyr + lat === 0) return undefined
  return cyr >= lat ? 'cyrl' : 'latn'
}

/**
 * True when the query is written in a different script than most of the
 * candidate chunks (a Russian question to a Romanian or English textbook).
 *
 * Measured 2026-12-14 on the lyceum golden set (bge-m3): for these questions
 * the BM25 branch only matches stray tokens (numbers, glossary noise), and
 * fusing it in with RRF pushed the right chunk out of the top 5 — Russian
 * questions to the Romanian book 4/6 → 2/6, to the English book 8/10 → 7/10.
 * bge-m3 is multilingual, so the vector branch alone is the better ranking.
 */
export function isCrossScript(queryText: string, candidates: Chunk[]): boolean {
  const q = detectScript(queryText)
  const c = corpusScript(candidates)
  return q !== undefined && c !== undefined && q !== c
}
