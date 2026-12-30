/**
 * Extracts text from a source textbook PDF (see scripts/fetch-textbooks.ts) and
 * chunks it into ChunkDraft[] JSON, ready for `npm run seed` alongside the
 * hand-authored TS chunk drafts (see src/data/chunks/index.ts).
 *
 * Position-aware text reconstruction (pdfjs-dist gives glyphs, not lines) plus
 * three cleaning passes, because these are real government-scanned textbook
 * PDFs with real artifacts:
 *   1. Repeated running headers/footers (book title, page numbers) — stripped
 *      by frequency across pages, not by content, so it works for any book.
 *   2. Decorative-font glyph corruption: some textbooks render "problem number"
 *      icons via a custom font whose glyph IDs collide with Romanian-diacritic
 *      Unicode codepoints in PDF text extraction, e.g. "ăţșțȚĂț" noise
 *      interleaved with real Cyrillic text. Stripped by pattern (runs of 2+
 *      diacritics with no vowel between them — real Romanian words don't do
 *      this) — see verified example in corpus/raw/chemistry/9/ru-488.pdf p5.
 *   3. Encoding-corruption guard: aborts loudly if the extracted text shows the
 *      `?`-flood signature that destroyed the legacy edu-rag-mvp corpus (see
 *      memory: diacritics silently replaced with literal '?' at ingestion) —
 *      better to fail the run than emit poisoned chunks.
 *
 * Chunking splits on recognized heading patterns (§ N, Глава N, Capitolul N,
 * numbered sections) with a sliding-window fallback (~800 chars, ~15% overlap)
 * for long or headingless spans, capped under bge-m3's ~512-token input limit.
 *
 * Run:
 *   npx tsx scripts/ingest-pdf.ts \
 *     --input corpus/raw/chemistry/9/ru-488.pdf \
 *     --subject chemistry --grade 9 --lang ru \
 *     --source "Химия. Учебник для 9 класса (Драгалина, Велишко), Editura ARC" \
 *     --out corpus/out/chemistry-9-ru.chunks.json
 *
 * Optional: --skip-pages 4 (skip cover/TOC), --topic-prefix chem (default:
 * derived from --subject), --min-chars 150, --max-chars 900.
 *
 * Curriculum mode (MoldSEF 2027): --curriculum assigns every chunk to the curriculum topic
 * whose pages contain it (src/data/curriculum, `metadata.page` = first printed page), instead
 * of a heading slug. --page-offset N converts PDF pages to printed pages (printed = pdf − N;
 * e.g. 1 for the Romanian grade-10 book, 0 for history grade 10). --book-id ctice-653 is
 * stored on every chunk. --last-page P (printed) ends the last lesson there; later pages
 * (glossary, projects, answers) stay unmapped (`<subject>-<grade>-general`). Chunks record their own printed pageFrom/pageTo, not the section's.
 * Omit --max-chunks to keep the whole book (packs are split per grade, see seed-packs.ts).
 * --id-tag a2 puts a tag into chunk ids when a second book of the same subject and grade is
 * ingested (seed-packs refuses duplicate ids: the app stores chunks by id).
 * --single-column turns off two-column detection for a book that has none: on math pages every
 * formula piece is its own text item, the detector took them for a second column and cut each
 * line in two (grade 10/12 math, 2026-12-14).
 * --items reads pages prepared by scripts/math_layout.py (or scripts/ro_fonts.py, for Romanian books with
 * pre-Unicode fonts): math books keep fractions, powers and
 * roots (the PDF text alone has no fraction bars, and lone digits were dropped as page numbers).
 * --column-blocks reads a page by blocks of rows (see `columnBlocks`): for math books, where theory
 * runs across the page and exercises sit in two columns below it (2026-12-15; replaces
 * --single-column for them). Also used for the history 10–12 and Romanian 10 books: by the
 * hyphenation measure 0.67–0.78 vs 0.43–0.64 for the default (2026-12-15).
 */
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import type { TextItem } from 'pdfjs-dist/types/src/display/api'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { ChunkDraft } from '@/data/chunks/types'
import type { LearningLanguage } from '@/types'
import { getSubject } from '@/data/subjectRegistry'
import { topicForPage, topicPageSpans } from '@/data/curriculum/pageTopics'

interface Args {
  input: string
  subject: string
  grade: number
  lang: LearningLanguage
  source: string
  out: string
  skipPages: number
  topicPrefix: string
  minChars: number
  maxChars: number
  maxChunks?: number
  pageOffset: number
  curriculum: boolean
  lastPage?: number
  bookId?: string
  /** Inserted into chunk ids (`<subject>-<grade>-<lang>-<tag>-NNN`) when a second book of the same subject and grade shares the corpus, e.g. `a2`. */
  idTag?: string
  /** Page items prepared by scripts/math_layout.py (formulas already assembled) instead of the PDF's own text. */
  items?: string
  /** How a page is cut into columns: see `pageColumns` and --single-column / --column-blocks. */
  layout: ColumnLayout
}

function parseArgs(): Args {
  const a = process.argv.slice(2)
  const get = (flag: string) => {
    const i = a.indexOf(flag)
    return i === -1 ? undefined : a[i + 1]
  }
  const input = get('--input')
  const subject = get('--subject')
  const gradeRaw = get('--grade')
  const lang = get('--lang')
  const source = get('--source')
  const out = get('--out')
  if (!input || !subject || !gradeRaw || !lang || !source || !out) {
    throw new Error(
      'Required: --input <pdf> --subject <id> --grade <n> --lang <ro|ru|en> --source "<citation>" --out <chunks.json>',
    )
  }
  return {
    input,
    subject,
    grade: Number(gradeRaw),
    lang: lang as LearningLanguage,
    source,
    out,
    skipPages: Number(get('--skip-pages') ?? 0),
    topicPrefix: get('--topic-prefix') ?? subject,
    minChars: Number(get('--min-chars') ?? 150),
    maxChars: Number(get('--max-chars') ?? 900),
    maxChunks: get('--max-chunks') ? Number(get('--max-chunks')) : undefined,
    pageOffset: Number(get('--page-offset') ?? 0),
    curriculum: a.includes('--curriculum'),
    ...(get('--last-page') ? { lastPage: Number(get('--last-page')) } : {}),
    ...(get('--book-id') ? { bookId: get('--book-id') } : {}),
    ...(get('--id-tag') ? { idTag: get('--id-tag') } : {}),
    ...(get('--items') ? { items: get('--items') } : {}),
    layout: a.includes('--column-blocks') ? 'blocks' : a.includes('--single-column') ? 'single' : 'halves',
  }
}

interface PageLines {
  page: number
  lines: string[]
}

/**
 * Two-column layout: most lines sit entirely in one half and a fair share start in the right
 * half. Reading row by row would then interleave the two columns ("ствовала развитию… / только
 * в эволюции…"), so such pages are read left column first, then right. Items that cross the
 * middle (titles, wide figures' captions) go with the left column, in their vertical place.
 */
export function splitColumns(items: TextItem[], pageWidth: number): TextItem[][] {
  const mid = pageWidth / 2
  const text = items.filter((it) => it.str.trim())
  if (text.length < 20) return [items]
  const right = text.filter((it) => (it.transform[4] as number) >= mid - 4)
  const crossing = text.filter((it) => (it.transform[4] as number) < mid - 4 && (it.transform[4] as number) + it.width > mid + 8)
  const twoColumns = right.length / text.length > 0.3 && crossing.length / text.length < 0.1
  if (!twoColumns) return [items]
  const rightSet = new Set(right)
  return [text.filter((it) => !rightSet.has(it)), right]
}

/**
 * Column layouts: `halves` (default) — `splitColumns`, the whole page either one column or two
 * at the middle; `single` — never split (--single-column); `blocks` — `columnBlocks` (--column-blocks).
 */
export type ColumnLayout = 'halves' | 'single' | 'blocks'

/** Columns of one page in reading order, each read top to bottom by `reconstructLines`. */
export function pageColumns(items: TextItem[], pageWidth: number, layout: ColumnLayout): TextItem[][] {
  if (layout === 'single') return [items]
  if (layout === 'blocks') return columnBlocks(items, pageWidth)
  return splitColumns(items, pageWidth)
}

const itemX = (it: TextItem) => it.transform[4] as number

/**
 * Math textbooks mix layouts on one page: theory across the page, then exercises in two columns,
 * and a formula line arrives as many small items whose gaps fool `splitColumns`. So the page is
 * read by blocks of rows instead (top to bottom). Consecutive rows that leave a common vertical
 * gap (gutter) in the middle 30–70% of the page form a block; a row that crosses every such gap
 * (a full-width line) ends it. A block of 6+ rows with text on both sides of the gap (3+ and
 * 30%+ of its rows on each side) is read left column first, then right; any other
 * block keeps its rows whole. Measured on 7 math books by how many end-of-line hyphenations join
 * into a word that occurs elsewhere in the book (2026-12-15): 0.55–0.75 vs 0.30–0.54 for
 * `single` and 0.02–0.50 for `halves`.
 */
export function columnBlocks(items: TextItem[], pageWidth: number): TextItem[][] {
  const text = items.filter((it) => it.str.trim())
  const byY = new Map<number, TextItem[]>()
  for (const it of text) {
    const y = Math.round((it.transform[5] as number) / 2) * 2 // same bucketing as reconstructLines
    const row = byY.get(y) ?? []
    row.push(it)
    byY.set(y, row)
  }
  const rows = [...byY.entries()].sort((a, b) => b[0] - a[0]).map(([, r]) => r)
  if (rows.length < 6) return [text]
  const lo = Math.floor(pageWidth * 0.3)
  const hi = Math.ceil(pageWidth * 0.7)
  const PAD = 2
  const freeXs = (row: TextItem[]) => {
    const free: boolean[] = []
    for (let x = lo; x <= hi; x++) free.push(!row.some((it) => itemX(it) - PAD < x && itemX(it) + it.width + PAD > x))
    return free
  }
  const hasLeft = (row: TextItem[], x: number) => row.some((it) => itemX(it) + it.width < x)
  const hasRight = (row: TextItem[], x: number) => row.some((it) => itemX(it) > x)

  const out: TextItem[][] = []
  let block: TextItem[][] = []
  let gap: boolean[] = []
  const flush = () => {
    if (block.length === 0) return
    // the gap position that leaves the most rows on its weaker side (rows of the two columns
    // need not share a baseline)
    let gx = -1
    let best = 0
    for (let i = 0; i < gap.length; i++) {
      if (!gap[i]) continue
      const x = lo + i
      const side = Math.min(block.filter((r) => hasLeft(r, x)).length, block.filter((r) => hasRight(r, x)).length)
      if (side > best) [best, gx] = [side, x]
    }
    const twoColumns = gx >= 0 && block.length >= 6 && best >= 3 && best >= block.length * 0.3
    const all = block.flat()
    if (twoColumns) out.push(all.filter((it) => itemX(it) < gx), all.filter((it) => itemX(it) >= gx))
    else out.push(all)
    block = []
  }
  for (const row of rows) {
    const free = freeXs(row)
    const shared = gap.map((v, i) => v && free[i]!)
    if (block.length > 0 && shared.some(Boolean)) {
      block.push(row)
      gap = shared
      continue
    }
    flush()
    block = [row]
    gap = free
  }
  flush()
  return out
}

/** Groups glyph items into visual lines (by y) then reading order (by x) — raw
 * pdfjs text items arrive roughly in content-stream order, not visual order. */
export function reconstructLines(items: TextItem[]): string[] {
  const rows = new Map<number, { x: number; str: string }[]>()
  for (const it of items) {
    if (!it.str.trim()) continue
    const y = Math.round((it.transform[5] as number) / 2) * 2 // bucket to tolerate sub-pixel jitter
    const row = rows.get(y) ?? []
    row.push({ x: it.transform[4] as number, str: it.str })
    rows.set(y, row)
  }
  const ys = [...rows.keys()].sort((a, b) => b - a) // top of page first (PDF y grows upward)
  return ys.map((y) =>
    rows
      .get(y)!
      .sort((a, b) => a.x - b.x)
      .map((s) => s.str)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim(),
  )
}

async function extractPages(path: string, skipPages: number, layout: ColumnLayout = 'halves'): Promise<PageLines[]> {
  const data = new Uint8Array(await readFile(path))
  const doc = await getDocument({ data, useSystemFonts: true }).promise
  const pages: PageLines[] = []
  for (let p = skipPages + 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p)
    const content = await page.getTextContent()
    const width = page.getViewport({ scale: 1 }).width
    const lines = pageColumns(content.items as TextItem[], width, layout)
      .flatMap((column) => reconstructLines(column))
      .filter(Boolean)
    pages.push({ page: p, lines })
  }
  return pages
}

interface PreparedPage {
  page: number
  width: number
  height: number
  items: { str: string; x: number; y: number; w: number; size: number }[]
}

/** Pages from math_layout.py: each item is a piece of a line with whole formulas in it. */
export function pagesFromItems(pages: PreparedPage[], skipPages: number, layout: ColumnLayout): PageLines[] {
  return pages
    .filter((p) => p.page > skipPages)
    .map((p) => {
      const items = p.items.map(
        (i) => ({ str: i.str, width: i.w, height: i.size, transform: [i.size, 0, 0, i.size, i.x, p.height - i.y] }) as unknown as TextItem,
      )
      return {
        page: p.page,
        lines: pageColumns(items, p.width, layout)
          .flatMap((column) => reconstructLines(column))
          .filter(Boolean),
      }
    })
}

/** Strips lines that repeat verbatim across many pages (running headers/footers). */
function stripRunningHeaders(pages: PageLines[]): PageLines[] {
  const freq = new Map<string, number>()
  for (const p of pages) {
    for (const line of p.lines) {
      if (line.length === 0 || line.length > 100) continue // long lines are real content, never headers
      freq.set(line, (freq.get(line) ?? 0) + 1)
    }
  }
  const threshold = Math.max(3, Math.floor(pages.length * 0.15))
  const headerLines = new Set([...freq.entries()].filter(([, n]) => n >= threshold).map(([l]) => l))
  return pages.map((p) => ({ ...p, lines: p.lines.filter((l) => !headerLines.has(l)) }))
}

// Runs of 2+ Romanian-diacritic characters with no vowel between them are never
// real Romanian words (every real word alternates consonants/diacritics with
// vowels) — this is decorative-font glyph noise, see file header.
const GLYPH_NOISE_RE = /[ăâîșțĂÂÎȘȚ]{2,}/g
// In Romanian text two or three such letters in a row are ordinary ("viață", "științe"): the rule above
// turned every "-ță" word of the grade 10 Romanian book into a stump ("via"). Found 2026-12-31.
const GLYPH_NOISE_RO_RE = /[ăâîșțĂÂÎȘȚ]{4,}/g
// Bare page-number / stray-digit lines left over after header stripping.
const PAGE_NUMBER_LINE_RE = /^\d{1,4}$/
// Table-of-contents dot-leader entries ("...название темы . . . . . . 54").
const TOC_LINE_RE = /(\.\s*){4,}\d+\s*$/

/**
 * Repairs a specific, verified font-encoding bug seen in at least one source
 * PDF (corpus/raw/math/9/ru-654.pdf): some glyphs' ToUnicode CMap maps
 * Cyrillic bytes through Windows-1251 as if they were Latin-1, so "Глава"
 * (Chapter) extracts as "Ãëàâà". This is a clean, reversible byte confusion —
 * Windows-1251's 0xC0–0xFF range maps linearly onto U+0410–U+044F (А–я), and
 * that's exactly the U+00C0–U+00FF Latin-1-supplement range these glyphs
 * decode to. Only characters in that narrow range are touched; ASCII (digits,
 * Latin formula variables) and already-correct Cyrillic (U+0400+, most of the
 * body text in the same book decodes fine) pass through untouched.
 *
 * ONLY SAFE for lang='ru' text: â/î (U+00E2/U+00EE) are real Romanian letters,
 * and this repair would silently mangle them — see the ru-only call site.
 */
function repairCp1251Latin1Confusion(line: string): string {
  let latin1SupCount = 0
  for (const ch of line) {
    const cp = ch.codePointAt(0) ?? 0
    if (cp >= 0xc0 && cp <= 0xff) latin1SupCount++
  }
  if (latin1SupCount < 3) return line // not enough signal to risk a rewrite
  return Array.from(line)
    .map((ch) => {
      const cp = ch.codePointAt(0) ?? 0
      if (cp === 0xa8) return 'Ё'
      if (cp === 0xb8) return 'ё'
      if (cp >= 0xc0 && cp <= 0xff) return String.fromCodePoint(0x410 + (cp - 0xc0))
      return ch
    })
    .join('')
}

/** ş ţ (cedilla) → ș ț (comma below), the standard Romanian letters: books mix both. */
const commaBelow = (s: string) => s.replace(/[şţŞŢ]/g, (c) => ({ ş: 'ș', ţ: 'ț', Ş: 'Ș', Ţ: 'Ț' })[c]!)

export function cleanLine(line: string, lang: LearningLanguage): string | undefined {
  if (TOC_LINE_RE.test(line)) return undefined
  const repaired = lang === 'ru' ? repairCp1251Latin1Confusion(line) : lang === 'ro' ? commaBelow(line) : line
  const cleaned = repaired.replace(lang === 'ro' ? GLYPH_NOISE_RO_RE : GLYPH_NOISE_RE, ' ').replace(/\u00AD(?!\s*$)/g, '').replace(/\s+/g, ' ').trim()
  return cleaned || undefined
}

/** True if a chunk is mostly numbers/symbols — reference tables (periodic
 * table appendix, formula sheets) rather than explanatory prose. These are
 * real pages in the source PDF but make poor retrievable text chunks: high
 * token density, near-zero semantic content a query would actually match. */
function isReferenceTableNoise(text: string): boolean {
  const nonSpace = text.replace(/\s/g, '')
  if (nonSpace.length === 0) return true
  const digits = (text.match(/\d/g) ?? []).length
  return digits / nonSpace.length > 0.25
}

/** Aborts if the text shows the '?'-flood signature that destroyed the legacy
 * edu-rag-mvp corpus (diacritics silently replaced with literal '?' on ingest). */
function assertNotCorrupted(text: string, lang: LearningLanguage): void {
  if (lang !== 'ro') return
  const qMarks = (text.match(/\?/g) ?? []).length
  const words = text.split(/\s+/).length || 1
  const ratio = qMarks / words
  if (ratio > 0.02) {
    throw new Error(
      `Suspiciously high '?' density (${qMarks} in ${words} words, ratio ${ratio.toFixed(3)}) — ` +
        `this looks like the same diacritic-corruption signature that destroyed the legacy edu-rag-mvp ` +
        `corpus (ă/â/î/ș/ț replaced with literal '?' at ingestion). Refusing to emit chunks. Inspect the ` +
        `source PDF/encoding before retrying.`,
    )
  }
}

interface Section {
  heading?: string
  pageFrom: number
  pageTo: number
  text: string
  /** Where each PDF page starts inside `text` (ascending offsets). */
  pageMarks: { offset: number; page: number }[]
}

/** PDF page of the character at `offset` in a section. */
function pageAt(section: Section, offset: number): number {
  let page = section.pageFrom
  for (const m of section.pageMarks) {
    if (m.offset > offset) break
    page = m.page
  }
  return page
}

const HEADING_RE = /^(§\s*\d+\.?|Глава\s+\d+\.?|Capitolul\s+\d+\.?|Тема\s+\d+\.?|\d+\.\d+\.\s+\S)/

/** Joins a line to the text, undoing end-of-line hyphenation ("экономиче-" + "ской" →
 * "экономической"): a letter, a hyphen at the very end, and a next line starting lowercase.
 * In many books the hyphen is a separate text item, so the line ends "дей -"; that is joined
 * too, except in English, where a spaced hyphen at a line end was a dash in every case seen
 * (2026-12-15: in the Russian and Romanian books ~78% of such joins give a word found
 * elsewhere in the same book, the rest are mostly rare words). */
export function appendLine(text: string, line: string, lang?: LearningLanguage): string {
  if (!text) return line
  if (text.endsWith('\u00AD')) return text.slice(0, -1) + line // a soft hyphen at a line end always splits a word
  if (/^\p{Ll}/u.test(line)) {
    if (/\p{L}-$/u.test(text)) return text.slice(0, -1) + line
    if (lang !== 'en' && /\p{L} -$/u.test(text)) return text.slice(0, -2) + line
  }
  return text + '\n' + line
}

/** Splits cleaned pages into sections at recognized heading lines. Content
 * before the first heading becomes an untitled leading section (often front
 * matter — dropped later if too short). */
function splitIntoSections(pages: PageLines[], lang: LearningLanguage): Section[] {
  const sections: Section[] = []
  let current: Section = { pageFrom: pages[0]?.page ?? 1, pageTo: pages[0]?.page ?? 1, text: '', pageMarks: [] }

  for (const p of pages) {
    for (const rawLine of p.lines) {
      const line = cleanLine(rawLine, lang)
      if (!line || PAGE_NUMBER_LINE_RE.test(line)) continue
      // (line is defined and non-empty past this point — cleanLine returns
      // undefined for empty/TOC-only lines)

      if (HEADING_RE.test(line) && current.text.trim().length > 0) {
        sections.push(current)
        current = { heading: line, pageFrom: p.page, pageTo: p.page, text: '', pageMarks: [] }
      } else if (HEADING_RE.test(line) && !current.heading) {
        current.heading = line
      }
      if (current.pageMarks.at(-1)?.page !== p.page) {
        current.pageMarks.push({ offset: current.text.length, page: p.page })
      }
      current.text = appendLine(current.text, line, lang)
      current.pageTo = p.page
    }
  }
  if (current.text.trim()) sections.push(current)
  return sections
}

/** Sliding-window split for one section's text, respecting sentence ends where
 * possible so a chunk doesn't cut off mid-formula-explanation. */
interface Piece {
  text: string
  start: number
  end: number
}

function windowSection(text: string, minChars: number, maxChars: number): Piece[] {
  if (text.length <= maxChars) return text.length >= minChars ? [{ text, start: 0, end: text.length }] : []
  const overlap = Math.floor(maxChars * 0.15)
  const out: Piece[] = []
  let start = 0
  while (start < text.length) {
    let end = Math.min(start + maxChars, text.length)
    if (end < text.length) {
      const lastBreak = text.lastIndexOf('\n', end)
      const lastSentence = text.lastIndexOf('. ', end)
      const boundary = Math.max(lastBreak, lastSentence)
      if (boundary > start + minChars) end = boundary + 1
    }
    const piece = text.slice(start, end).trim()
    if (piece.length >= minChars) out.push({ text: piece, start, end })
    if (end >= text.length) break
    start = end - overlap
  }
  return out
}

/** Evenly-spaced sample across the whole array (not just the first N) — keeps
 * topic coverage spread across the whole book rather than truncating to
 * chapter 1. Used to cap pack size: a full textbook's sliding-window chunking
 * easily produces 500-1200+ chunks, which is real coverage but a multi-MB
 * pack; --max-chunks keeps demo packs a reasonable download size. */
function strideSample<T>(arr: T[], n: number): T[] {
  if (arr.length <= n) return arr
  const step = arr.length / n
  const out: T[] = []
  for (let i = 0; i < n; i++) out.push(arr[Math.floor(i * step)]!)
  return out
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
}

async function main(): Promise<void> {
  const args = parseArgs()
  console.log(`[ingest-pdf] reading ${args.input}`)
  const rawPages = args.items
    ? pagesFromItems((JSON.parse(await readFile(args.items, 'utf8')) as { pages: PreparedPage[] }).pages, args.skipPages, args.layout)
    : await extractPages(args.input, args.skipPages, args.layout)
  console.log(`[ingest-pdf] extracted ${rawPages.length} pages`)

  const pages = stripRunningHeaders(rawPages)
  const fullTextForGuard = pages.flatMap((p) => p.lines).join(' ')
  assertNotCorrupted(fullTextForGuard, args.lang)

  const sections = splitIntoSections(pages, args.lang)
  console.log(`[ingest-pdf] found ${sections.length} sections`)

  const spans = args.curriculum
    ? topicPageSpans(
        (getSubject(args.subject)?.topicTree ?? []).filter((t) => t.gradeLevel === args.grade),
        args.lastPage,
      )
    : []
  if (args.curriculum && spans.length === 0) {
    throw new Error(`--curriculum: no paged topics for ${args.subject} grade ${args.grade} in src/data/curriculum`)
  }
  const printed = (pdfPage: number) => pdfPage - args.pageOffset

  const drafts: ChunkDraft[] = []
  let n = 0
  for (const section of sections) {
    const pieces = windowSection(section.text, args.minChars, args.maxChars)
    const topicSlug = section.heading ? slugify(section.heading) : 'general'
    for (const { text: piece, start, end } of pieces) {
      if (isReferenceTableNoise(piece)) continue
      const pageFrom = printed(pageAt(section, start))
      const pageTo = printed(pageAt(section, Math.max(start, end - 1)))
      const topicId = args.curriculum
        ? (topicForPage(spans, pageFrom) ?? `${args.topicPrefix}-${args.grade}-general`)
        : `${args.topicPrefix}-${topicSlug}`
      n++
      const header = `[${args.subject} · ${args.lang === 'ro' ? `clasa a ${args.grade}-a` : `класс ${args.grade}`}${section.heading ? ' · ' + section.heading : ''}]\n`
      drafts.push({
        id: `${args.subject}-${args.grade}-${args.lang}-${args.idTag ? args.idTag + '-' : ''}${String(n).padStart(3, '0')}`,
        subjectId: args.subject,
        topicId,
        language: args.lang,
        text: header + piece,
        source: args.source,
        gradeLevel: args.grade,
        metadata: {
          pageFrom,
          pageTo,
          grade: args.grade,
          ...(args.bookId ? { bookId: args.bookId } : {}),
        },
      })
    }
  }

  if (args.curriculum) {
    const mapped = drafts.filter((d) => !d.topicId.endsWith('-general')).length
    console.log(`[ingest-pdf] curriculum: ${mapped}/${drafts.length} chunks mapped to ${spans.length} topics`)
  }
  const sampled = args.maxChunks ? strideSample(drafts, args.maxChunks) : drafts
  if (sampled.length < drafts.length) {
    console.log(`[ingest-pdf] sampled ${sampled.length}/${drafts.length} chunks (--max-chunks ${args.maxChunks}, evenly spread)`)
  }
  console.log(`[ingest-pdf] emitting ${sampled.length} chunks (min=${args.minChars} max=${args.maxChars} chars)`)
  await mkdir(dirname(args.out), { recursive: true })
  await writeFile(args.out, JSON.stringify(sampled, null, 2), 'utf8')
  console.log(`[ingest-pdf] wrote ${args.out}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[ingest-pdf] failed:', err)
    process.exit(1)
  })
}
