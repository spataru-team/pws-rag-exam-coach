import { describe, it, expect } from 'vitest'
import type { ChunkDraft } from '@/data/chunks'
import type { ExamPaper, Subject } from '@/types'
import type { QuickItem } from '@/types/item'
import { buildCoverage, renderMarkdown } from './coverage-report'

const subject = {
  id: 'history',
  topicTree: [
    { id: 'h-t1', gradeLevel: 10, moduleId: 'h-m1', title: { ru: 'Тема 1' }, metadata: { page: 12 } },
    { id: 'h-t2', gradeLevel: 10, moduleId: 'h-m1', title: { ru: 'Тема 2' }, metadata: { page: 20 } },
    { id: 'h-old', gradeLevel: 9, title: { ru: 'Старая' } },
  ],
} as unknown as Subject
const chunk = (topicId: string, grade = 10) =>
  ({ id: topicId, subjectId: 'history', topicId, gradeLevel: grade, text: '', source: 'book', language: 'ru', metadata: { bookId: 'ctice-653' } }) as ChunkDraft
const item = (topicId: string, status = 'approved') => ({ topicId, status }) as unknown as QuickItem

describe('coverage report', () => {
  const chunks = [chunk('h-t1'), chunk('h-t1'), chunk('h-t1'), chunk('h-t2'), chunk('history-10-general')]
  const items = [...Array.from({ length: 5 }, () => item('h-t1')), item('h-t2', 'draft')]
  const papers = { history: [{ id: 'p', year: 2026, grade: 10, items: [{ baremRule: 'x' }, { baremRule: '' }] }] as unknown as ExamPaper[] }
  const [g10] = buildCoverage([subject], chunks, items, papers, { grades: [10] })

  it('counts material and approved items per topic, with levels', () => {
    expect(g10!.topics.map((t) => [t.topicId, t.chunks, t.material, t.items, t.check])).toEqual([
      ['h-t1', 3, 'ok', 5, 'ok'],
      ['h-t2', 1, 'low', 0, 'none'],
    ])
    expect(g10!.summary).toEqual({ topics: 2, materialOk: 1, checkOk: 1, materialNone: 0 })
  })

  it('reports unmapped chunks, books, modules and exam papers with barem', () => {
    expect(g10!.unmappedChunks).toBe(1)
    expect(g10!.books).toEqual(['ctice-653'])
    expect(g10!.modules).toBe(1)
    expect(g10!.examPapers).toEqual([{ id: 'p', year: 2026, items: 2, withBarem: 1 }])
  })

  it('a grade with a textbook but no curriculum is still listed', () => {
    const all = buildCoverage([subject], [...chunks, chunk('x', 11)], items, papers)
    expect(all.map((g) => [g.grade, g.summary.topics, g.unmappedChunks])).toEqual([[9, 1, 0], [10, 2, 1], [11, 0, 1]])
  })

  it('markdown has the summary row and per-topic table, no textbook text', () => {
    const md = renderMarkdown([g10!], 'now')
    expect(md).toContain('| history | 10 | 1 | 2 | 1 (50%) | 0 | 1 (50%) | 1 | p (1/2) |')
    expect(md).toContain('| h-t2 Тема 2 | 20 | 🟡 1 | 🔴 0 |')
  })
})
