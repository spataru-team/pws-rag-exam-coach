import { beforeAll, describe, expect, it } from 'vitest'
import { loadMathParser } from './math/parse'
import { gradeTrial, parseCode, summarize, trialPlan, type TrialRecord } from './trial'

beforeAll(async () => {
  await loadMathParser()
})

describe('trial plan', () => {
  it('four consecutive participants cover both orders with both pairings', () => {
    const plans = [1, 2, 3, 4].map((n) => trialPlan(n).map((s) => `${s.mode}:${s.task.id}`).join(' '))
    expect(new Set(plans).size).toBe(4)
    for (const n of [1, 2, 3, 4, 17]) {
      const p = trialPlan(n)
      expect(p).toHaveLength(6)
      expect(p.filter((s) => s.mode === 'steps')).toHaveLength(3)
      expect(new Set(p.map((s) => s.task.id)).size).toBe(6)
    }
    // Over a block of four, each set meets each way equally often.
    const pairs = [1, 2, 3, 4].flatMap((n) => trialPlan(n).map((s) => s.mode + s.task.id[0]))
    for (const k of ['answerX', 'answerY', 'stepsX', 'stepsY']) expect(pairs.filter((x) => x === k)).toHaveLength(6)
  })
  it('reads participant codes', () => {
    expect(parseCode('P07')).toBe(7)
    expect(parseCode('р12')).toBe(12)
    expect(parseCode('0')).toBeUndefined()
    expect(parseCode('Anna')).toBeUndefined()
  })
})

describe('trial grading', () => {
  const find = (id: string, mode: 'answer' | 'steps') => [1, 2, 3, 4].flatMap(trialPlan).find((s) => s.task.id === id && s.mode === mode)!
  it('accepts right solutions in both ways', () => {
    for (const [id, ans] of [['X1', 'x=7'], ['X2', 'x=2;x=5'], ['X3', 'x=-3'], ['Y1', '5'], ['Y2', '3;5'], ['Y3', 'x=-5']] as const) {
      expect(gradeTrial(find(id, 'answer'), [ans])?.correct, id).toBe(true)
      expect(gradeTrial(find(id, 'steps'), [ans])?.correct, id).toBe(true)
    }
    expect(gradeTrial(find('X3', 'steps'), ['x^2=9', 'x=\\pm3', 'x=-3'])?.correct).toBe(true)
  })
  it('names the line of the extra root only in the step-by-step way', () => {
    expect(gradeTrial(find('X3', 'steps'), ['x^2=9', 'x=\\pm3'])?.diagnosis).toMatchObject({ step: 1, kind: 'extraRoot', value: '3' })
    expect(gradeTrial(find('X3', 'answer'), ['x=\\pm3'])?.diagnosis).toMatchObject({ step: 0, kind: 'extraRoot' })
    expect(gradeTrial(find('X3', 'answer'), [''])).toBeUndefined()
  })
})

it('summary counts corrections among wrong first attempts only', () => {
  const at = (correct: boolean, seconds: number) => ({ correct, score: correct ? 1 : 0, entry: [], seconds })
  const rec = { tasks: [
    { taskId: 'X1', mode: 'steps', unreadable: 1, attempts: [at(true, 10)] },
    { taskId: 'X2', mode: 'steps', unreadable: 0, attempts: [at(false, 20), at(true, 10)] },
    { taskId: 'X3', mode: 'steps', unreadable: 0, attempts: [at(false, 40), at(false, 10)] },
    { taskId: 'Y1', mode: 'answer', unreadable: 0, attempts: [at(false, 5), at(false, 5)] },
  ] } as unknown as TrialRecord
  expect(summarize([rec], 'steps')).toEqual({ tasks: 3, firstTry: 1, wrongFirst: 2, corrected: 1, unreadable: 1, medianSeconds: 30 })
  expect(summarize([rec], 'answer')).toMatchObject({ tasks: 1, wrongFirst: 1, corrected: 0 })
})
