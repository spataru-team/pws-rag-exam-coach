/**
 * Coverage report: for every curriculum topic — how much textbook material the RAG has
 * (chunks mapped to the topic by scripts/ingest-pdf.ts --curriculum), how many approved
 * quick items exist (src/data/items), and per grade how many past exam papers with an
 * official barem are registered. This is the evidence for "the textbooks and rubrics are
 * sufficient and processed": red cells are gaps to close before a release.
 *
 * Run:  npx tsx scripts/coverage-report.ts [--corpus <dir with *.chunks.json>] [--out <dir>]
 *                                          [--subjects history,romanian] [--grades 10,11]
 *   --corpus defaults to CORPUS_DIR or corpus/out; hand-authored src/data/chunks are always
 *   included. Writes coverage.json and coverage.md into --out (default coverage/).
 * Only counts and page numbers are written — never textbook text.
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chunkDraftsBySubject, type ChunkDraft } from '@/data/chunks'
import { listSubjects } from '@/data/subjectRegistry'
import { itemBank } from '@/data/items'
import { examPapersBySubject } from '@/data/exams'
import type { ExamPaper, Subject } from '@/types'
import type { QuickItem } from '@/types/item'

/** A topic has enough textbook material for retrieval / enough items for one topic check. */
export const MIN_CHUNKS = 3
export const MIN_ITEMS = 5

export type Level = 'ok' | 'low' | 'none'

export interface TopicCoverage {
  topicId: string
  title: string
  moduleId?: string
  page?: number
  chunks: number
  items: number
  material: Level
  check: Level
}

export interface GradeCoverage {
  subjectId: string
  grade: number
  topics: TopicCoverage[]
  modules: number
  /** Chunks of this grade not mapped to any curriculum topic (front matter, appendix, or a
   * book ingested without --curriculum). */
  unmappedChunks: number
  books: string[]
  examPapers: { id: string; year: number; items: number; withBarem: number }[]
  summary: { topics: number; materialOk: number; checkOk: number; materialNone: number }
}

const level = (n: number, min: number): Level => (n >= min ? 'ok' : n > 0 ? 'low' : 'none')

export function buildCoverage(
  subjects: readonly Subject[],
  chunks: readonly ChunkDraft[],
  items: readonly QuickItem[],
  papers: Partial<Record<string, ExamPaper[]>>,
  filter: { subjects?: string[]; grades?: number[] } = {},
): GradeCoverage[] {
  const out: GradeCoverage[] = []
  for (const subject of subjects) {
    if (filter.subjects?.length && !filter.subjects.includes(subject.id)) continue
    // Grades with curriculum topics AND grades that only have ingested textbooks (no
    // curriculum yet) — the latter show up as "0 topics, N unmapped chunks".
    const grades = [
      ...new Set([
        ...subject.topicTree.map((t) => t.gradeLevel),
        ...chunks.filter((c) => c.subjectId === subject.id).map((c) => c.gradeLevel),
      ]),
    ].sort((a, b) => a - b)
    for (const grade of grades) {
      if (filter.grades?.length && !filter.grades.includes(grade)) continue
      const topics = subject.topicTree.filter((t) => t.gradeLevel === grade)
      const topicIds = new Set(topics.map((t) => t.id))
      const gradeChunks = chunks.filter((c) => c.subjectId === subject.id && c.gradeLevel === grade)
      const rows: TopicCoverage[] = topics.map((t) => {
        const nChunks = gradeChunks.filter((c) => c.topicId === t.id).length
        const nItems = items.filter((i) => i.topicId === t.id && i.status === 'approved').length
        const page = Number(t.metadata?.page)
        return {
          topicId: t.id,
          title: t.title.ru ?? t.title.ro ?? t.title.en ?? t.id,
          ...(t.moduleId ? { moduleId: t.moduleId } : {}),
          ...(Number.isInteger(page) && page > 0 ? { page } : {}),
          chunks: nChunks,
          items: nItems,
          material: level(nChunks, MIN_CHUNKS),
          check: level(nItems, MIN_ITEMS),
        }
      })
      const gradePapers = (papers[subject.id] ?? []).filter((p) => p.grade === grade)
      out.push({
        subjectId: subject.id,
        grade,
        topics: rows,
        modules: new Set(topics.map((t) => t.moduleId).filter(Boolean)).size,
        unmappedChunks: gradeChunks.filter((c) => !topicIds.has(c.topicId)).length,
        books: [...new Set(gradeChunks.map((c) => String(c.metadata?.bookId ?? c.source)))].sort(),
        examPapers: gradePapers.map((p) => ({
          id: p.id,
          year: p.year,
          items: p.items.length,
          withBarem: p.items.filter((i) => i.baremRule.trim().length > 0).length,
        })),
        summary: {
          topics: rows.length,
          materialOk: rows.filter((r) => r.material === 'ok').length,
          checkOk: rows.filter((r) => r.check === 'ok').length,
          materialNone: rows.filter((r) => r.material === 'none').length,
        },
      })
    }
  }
  return out
}

const ICON: Record<Level, string> = { ok: '🟢', low: '🟡', none: '🔴' }
const pct = (a: number, b: number) => (b === 0 ? '—' : `${Math.round((a / b) * 100)}%`)

export function renderMarkdown(report: readonly GradeCoverage[], generatedAt: string): string {
  const lines: string[] = [
    '# Coverage report: curriculum topics × textbook material × checks',
    '',
    `Generated ${generatedAt}. Material: 🟢 ≥${MIN_CHUNKS} textbook chunks, 🟡 1–${MIN_CHUNKS - 1}, 🔴 none. ` +
      `Check: 🟢 ≥${MIN_ITEMS} approved items (one topic check), 🟡 1–${MIN_ITEMS - 1}, 🔴 none.`,
    '',
    '| Subject | Grade | Modules | Topics | Material 🟢 | Material 🔴 | Check 🟢 | Unmapped chunks | Exam papers (items with barem) |',
    '|---|---|---|---|---|---|---|---|---|',
  ]
  for (const g of report) {
    const papers = g.examPapers.length ? g.examPapers.map((p) => `${p.id} (${p.withBarem}/${p.items})`).join(', ') : '—'
    lines.push(
      `| ${g.subjectId} | ${g.grade} | ${g.modules} | ${g.summary.topics} | ${g.summary.materialOk} (${pct(g.summary.materialOk, g.summary.topics)}) | ` +
        `${g.summary.materialNone} | ${g.summary.checkOk} (${pct(g.summary.checkOk, g.summary.topics)}) | ${g.unmappedChunks} | ${papers} |`,
    )
  }
  for (const g of report) {
    if (g.modules === 0) continue // topic-level detail only for curriculum (module-based) grades
    lines.push('', `## ${g.subjectId} — grade ${g.grade}`, '', `Books: ${g.books.join('; ') || '—'}`, '')
    lines.push('| Topic | Page | Chunks | Items |', '|---|---|---|---|')
    for (const t of g.topics) {
      lines.push(`| ${t.topicId} ${t.title} | ${t.page ?? '—'} | ${ICON[t.material]} ${t.chunks} | ${ICON[t.check]} ${t.items} |`)
    }
  }
  return lines.join('\n') + '\n'
}

async function loadCorpus(dir: string): Promise<ChunkDraft[]> {
  let files: string[]
  try {
    files = (await readdir(dir)).filter((f) => f.endsWith('.chunks.json'))
  } catch {
    return []
  }
  const all: ChunkDraft[] = []
  for (const f of files) all.push(...(JSON.parse(await readFile(join(dir, f), 'utf8')) as ChunkDraft[]))
  return all
}

async function main(): Promise<void> {
  const a = process.argv.slice(2)
  const get = (flag: string) => {
    const i = a.indexOf(flag)
    return i === -1 ? undefined : a[i + 1]
  }
  const root = join(dirname(fileURLToPath(import.meta.url)), '..')
  const corpusDir = get('--corpus') ?? process.env.CORPUS_DIR ?? join(root, 'corpus', 'out')
  const outDir = get('--out') ?? join(root, 'coverage')
  const list = (v?: string) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : undefined)
  const subjectsFilter = list(get('--subjects'))
  const gradesFilter = list(get('--grades'))?.map(Number)

  const chunks = [...Object.values(chunkDraftsBySubject).flat(), ...(await loadCorpus(corpusDir))]
  const report = buildCoverage(listSubjects(), chunks, itemBank, examPapersBySubject, {
    ...(subjectsFilter ? { subjects: subjectsFilter } : {}),
    ...(gradesFilter ? { grades: gradesFilter } : {}),
  })
  const generatedAt = new Date().toISOString()
  await mkdir(outDir, { recursive: true })
  await writeFile(join(outDir, 'coverage.json'), JSON.stringify({ generatedAt, corpusChunks: chunks.length, report }, null, 2) + '\n', 'utf8')
  await writeFile(join(outDir, 'coverage.md'), renderMarkdown(report, generatedAt), 'utf8')
  for (const g of report) {
    console.log(
      `[coverage] ${g.subjectId.padEnd(10)} grade ${String(g.grade).padStart(2)}: ${g.summary.topics} topics, ` +
        `material ok ${g.summary.materialOk}, none ${g.summary.materialNone}, check ok ${g.summary.checkOk}, papers ${g.examPapers.length}`,
    )
  }
  console.log(`[coverage] wrote ${join(outDir, 'coverage.md')}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[coverage] failed:', err)
    process.exit(1)
  })
}
