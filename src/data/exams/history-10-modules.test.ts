import { describe, it, expect } from 'vitest'
import { history10ModulePapers } from './history-10-modules'
import { modulePaperFor, examPapersForStudent } from './index'
import { gradeShortDeterministic } from '@/learning/baremGrader'
import { getSubject } from '@/data/subjectRegistry'

describe.each(history10ModulePapers)('$id (history grade-10 module paper)', (paper) => {
  it('is a grade-10 model paper tied to an existing history module', () => {
    expect(paper.subjectId).toBe('history')
    expect(paper.grade).toBe(10)
    expect(paper.source).toBe('model')
    expect(getSubject('history')!.modules?.some((m) => m.id === paper.moduleId)).toBe(true)
    expect(modulePaperFor(paper.moduleId!)?.id).toBe(paper.id)
  })

  it('items are ordered, ids unique, points sum to the total', () => {
    expect(paper.items.map((i) => i.order)).toEqual(paper.items.map((_, k) => k + 1))
    expect(new Set(paper.items.map((i) => i.id)).size).toBe(paper.items.length)
    expect(paper.items.reduce((s, i) => s + i.maxPoints, 0)).toBe(paper.totalPoints)
  })

  it('sub-criteria sum to their item total', () => {
    for (const item of paper.items) {
      if (item.subCriteria) expect(item.subCriteria.reduce((s, c) => s + c.maxPoints, 0)).toBe(item.maxPoints)
    }
  })

  it('every short item is graded position by position', () => {
    for (const item of paper.items.filter((i) => i.type === 'short')) {
      expect(item.answerSlots?.length).toBeGreaterThan(0)
      const key = item.answerSlots!.map((v) => v[0]!).join(', ')
      expect(gradeShortDeterministic(item, key).awarded).toBe(item.maxPoints)
      // the right answers in reverse order are not the right answers
      const reversed = [...item.answerSlots!].reverse().map((v) => v[0]!).join(', ')
      expect(gradeShortDeterministic(item, reversed).awarded).toBeLessThan(item.maxPoints)
    }
  })

  it('every figure exists in public/ (built by scripts/build-exam-maps.ts)', () => {
    const files = Object.keys(import.meta.glob('/public/assets/exams/**/*.svg')).map((f) => f.replace(/^\/public/, ''))
    for (const a of paper.items.flatMap((i) => i.assets ?? [])) expect(files).toContain(a.src)
  })
})

describe('history module papers in the registry', () => {
  it('a grade-10 history student gets the module-I paper first', () => {
    expect(examPapersForStudent('history', { grade: 10 })[0]?.id).toBe('hist10-m1-mw')
  })

  it('a module without a paper has none', () => {
    expect(modulePaperFor('hist10-m9')).toBeUndefined()
  })
})
