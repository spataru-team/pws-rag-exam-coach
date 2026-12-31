import { describe, expect, it } from 'vitest'
import { buildFeedbackPrompt } from './index'

const base = { subjectId: 'math' as const, supportLanguage: 'ru' as const, question: 'Q?', retrieved: [] }
const task = (extra: object) => buildFeedbackPrompt({ ...base, ...extra })[1]!.content.split('TASK:')[1]!

describe('buildFeedbackPrompt', () => {
  it('asks to compare a student answer before the verdict and forbids praising a wrong one', () => {
    const t = task({ studentAnswer: 'S = ab sin C' })
    expect(t.indexOf('compare')).toBeLessThan(t.indexOf('not correct yet'))
    expect(t).toContain('never call it correct')
  })
  it('does not count an omission around a right statement as a mistake', () => {
    expect(task({ studentAnswer: 'x' })).toContain('is not a mistake: the answer is correct')
  })
  it('gives no verdict task without an answer, and only a hint when asked', () => {
    expect(task({})).not.toContain('student answer, addressing')
    expect(task({ studentAnswer: 'x', hintOnly: true })).toContain('ONE short hint')
  })
})

describe('checking a written answer', () => {
  const task = (subjectId: 'math' | 'history' | 'biology') =>
    buildFeedbackPrompt({ subjectId, supportLanguage: 'ro', question: 'q', studentAnswer: 'a', retrieved: [] })[1]!.content
  it('compares formulas factor by factor, facts only by contradiction', () => {
    expect(task('math')).toContain('name every factor')
    for (const s of ['history', 'biology'] as const) {
      expect(task(s)).toContain('CONTRADICTED')
      expect(task(s)).not.toContain('name every factor')
    }
  })
})
