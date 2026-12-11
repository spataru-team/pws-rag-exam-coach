import { describe, it, expect, beforeEach } from 'vitest'
import { saveExamDraft, loadExamDraft, clearExamDraft, remainingSec } from './examDraft'

describe('examDraft', () => {
  beforeEach(() => localStorage.clear())

  it('round-trips answers, start time and tab leaves per profile+paper', () => {
    saveExamDraft('p1', 'ro-sb26', { answers: { a: 'x' }, startedAtMs: 1000, tabLeaves: 2 })
    expect(loadExamDraft('p1', 'ro-sb26')).toEqual({ answers: { a: 'x' }, startedAtMs: 1000, tabLeaves: 2 })
    expect(loadExamDraft('p1', 'other')).toBeNull()
    expect(loadExamDraft('p2', 'ro-sb26')).toBeNull()
  })

  it('clear removes the draft', () => {
    saveExamDraft('p1', 'x', { answers: {}, startedAtMs: 1, tabLeaves: 0 })
    clearExamDraft('p1', 'x')
    expect(loadExamDraft('p1', 'x')).toBeNull()
  })

  it('ignores corrupt or malformed stored data', () => {
    localStorage.setItem('examDraft:p1:x', '{not json')
    expect(loadExamDraft('p1', 'x')).toBeNull()
    localStorage.setItem('examDraft:p1:x', JSON.stringify({ answers: 'nope' }))
    expect(loadExamDraft('p1', 'x')).toBeNull()
  })

  it('remainingSec counts down from the original start and never goes negative', () => {
    expect(remainingSec(0, 2, 30_000)).toBe(90)
    expect(remainingSec(0, 2, 500_000)).toBe(0)
  })
})
