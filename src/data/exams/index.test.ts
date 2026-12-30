import { describe, it, expect } from 'vitest'
import { examPapersForSubject, examPapersForStudent, getExamPaper } from './index'

const GRADE9 = ['ro-pr26', 'ro-sb26', 'ro-ss26', 'ro-es26-1', 'ro-es26-2']

describe('exam paper registry', () => {
  it('still defaults romanian[0] to pr26 (existing /exam behavior unchanged)', () => {
    expect(examPapersForSubject('romanian')[0]?.id).toBe('ro-pr26')
  })

  it('registers the five official 2026 papers, then the grade-10 summative models', () => {
    const ids = examPapersForSubject('romanian').map((p) => p.id)
    expect(ids).toEqual([...GRADE9, 'ro10-sa', 'ro10-sb'])
  })

  it('getExamPaper finds sb26 by id', () => {
    expect(getExamPaper('ro-sb26')?.title).toContain('Faptă mică')
  })

  it('grade is set on every registered paper', () => {
    const all = [...examPapersForSubject('romanian'), ...examPapersForSubject('math')]
    expect(all.every((p) => typeof p.grade === 'number')).toBe(true)
  })

  it('profile filter is a no-op when omitted (grade-9 romanian has no profile split)', () => {
    expect(examPapersForSubject('romanian').map((p) => p.id)).toEqual(
      examPapersForSubject('romanian', 'real').map((p) => p.id),
    )
  })

  it('profile-agnostic papers (no profile set) pass any profile filter', () => {
    // romanian's papers carry no `profile` at all (grade 9, no split) — neither
    // filter value should exclude them.
    const all = [...GRADE9, 'ro10-sa', 'ro10-sb']
    expect(examPapersForSubject('romanian', 'real').map((p) => p.id)).toEqual(all)
    expect(examPapersForSubject('romanian', 'umanist').map((p) => p.id)).toEqual(all)
  })

  it("math-sb26 is tagged profile 'real' and survives a matching filter", () => {
    expect(examPapersForSubject('math', 'real').map((p) => p.id)).toEqual(['math-sb26', 'math9-sb26'])
    expect(examPapersForStudent('math', { grade: 9 }).map((p) => p.id)).toEqual(['math9-sb26'])
  })

  it('examPapersForStudent: the student\'s grade picks the paper set', () => {
    expect(examPapersForStudent('romanian', { grade: 10 }).map((p) => p.id)).toEqual(['ro10-sa', 'ro10-sb'])
    expect(examPapersForStudent('romanian', { grade: 9 }).map((p) => p.id)).toEqual(GRADE9)
    expect(examPapersForStudent('romanian', { grade: 10, profile: 'umanist' })[0]?.id).toBe('ro10-sa')
  })

  it('examPapersForStudent: no paper for the grade (or no grade) → every paper, pr26 first', () => {
    expect(examPapersForStudent('romanian', { grade: 11 })[0]?.id).toBe('ro-pr26')
    expect(examPapersForStudent('romanian', {})[0]?.id).toBe('ro-pr26')
  })

  it('examPapersForStudent: a profile with no match falls back to the grade set', () => {
    expect(examPapersForStudent('math', { grade: 12, profile: 'umanist' }).map((p) => p.id)).toEqual(['math-sb26'])
  })
})
