import { describe, expect, it } from 'vitest'
import { buildFeedbackPrompt } from './index'

const base = { subjectId: 'math' as const, supportLanguage: 'ru' as const, question: 'Q?', retrieved: [] }
const task = (extra: object) => buildFeedbackPrompt({ ...base, ...extra })[1]!.content.split('TASK:')[1]!

describe('buildFeedbackPrompt', () => {
  it('asks to compare a student answer before the verdict and forbids praising a wrong one', () => {
    const t = task({ studentAnswer: 'S = ab sin C' })
    expect(t.indexOf('compare')).toBeLessThan(t.indexOf('not correct yet'))
    expect(t).toContain('Never call such an answer correct')
  })
  it('gives no verdict task without an answer, and only a hint when asked', () => {
    expect(task({})).not.toContain('student answer, addressing')
    expect(task({ studentAnswer: 'x', hintOnly: true })).toContain('ONE short hint')
  })
})
