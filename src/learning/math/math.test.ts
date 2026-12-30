import { beforeAll, describe, expect, it } from 'vitest'
import type { MathAnswer, MathStepsItem } from '@/types'
import { loadMathParser, normalizeLatex, parseMath } from './parse'
import { evaluate } from './evaluate'
import { findRoots } from './compare'
import { parseIntervalSet, sameIntervalSet } from './intervals'
import { gradeFinal, gradeMathSteps, readRootList } from './grade'

beforeAll(async () => {
  await loadMathParser()
})

const score = (a: MathAnswer, s: string) => gradeFinal(a, s).score
const diag = (a: MathAnswer, s: string) => gradeFinal(a, s).diagnosis?.kind

describe('normalizeLatex', () => {
  it('reads decimal commas, Russian trig names and plain function names', () => {
    expect(normalizeLatex('3{,}5')).toBe('3.5')
    expect(normalizeLatex('2,5x')).toBe('2.5x')
    expect(normalizeLatex('\\operatorname{tg}x')).toBe('\\tan x')
    expect(normalizeLatex('sqrt(2)')).toBe('\\sqrt{2}')
    expect(normalizeLatex('2·3')).toContain('\\cdot')
  })
})

describe('evaluate', () => {
  const v = (s: string, env = {}) => evaluate(parseMath(s), env)
  it('computes roots, powers and logarithms as taught', () => {
    expect(v('\\sqrt[3]{-8}')).toBeCloseTo(-2)
    expect(v('27^{\\frac{2}{3}}')).toBeCloseTo(9)
    expect(v('\\log_2 8')).toBeCloseTo(3)
    expect(v('\\lg 1000')).toBeCloseTo(3)
    expect(v('\\log_{\\frac{1}{2}}4')).toBeCloseTo(-2)
    expect(v('\\ln e^{2}')).toBeCloseTo(2)
    expect(v('2\\sqrt{3}')).toBeCloseTo(2 * Math.sqrt(3))
  })
  it('is undefined outside the domain', () => {
    expect(v('\\sqrt{-4}')).toBeNaN()
    expect(v('\\log_2(-1)')).toBeNaN()
    expect(v('(-8)^{\\frac{1}{3}}')).toBeNaN() // a^(p/q) only for a > 0
    expect(v('\\frac{1}{x-1}', { x: 1 })).toBeNaN()
  })
})

describe('number answers: value and final form', () => {
  const a: MathAnswer = { kind: 'number', value: '3' }
  it('accepts the value, rejects others', () => {
    expect(score(a, '3')).toBe(1)
    expect(score(a, 'x=3')).toBe(1)
    expect(score(a, '4')).toBe(0)
  })
  it('does not give full marks for the task re-typed', () => {
    expect(score(a, '\\log_2 8')).toBe(0.5)
    expect(diag(a, '\\log_2 8')).toBe('notSimplified')
    expect(score(a, '\\frac{6}{2}')).toBe(0.5)
  })
  it('wants reduced fractions or exact decimals', () => {
    const f: MathAnswer = { kind: 'number', value: '\\frac{1}{4}' }
    expect(score(f, '\\frac{1}{4}')).toBe(1)
    expect(score(f, '0{,}25')).toBe(1)
    expect(score(f, '\\frac{2}{8}')).toBe(0.5)
  })
  it('wants radicals simplified like the key', () => {
    const r: MathAnswer = { kind: 'number', value: '2\\sqrt{3}' }
    expect(score(r, '2\\sqrt{3}')).toBe(1)
    expect(score(r, '\\sqrt{3}\\cdot 2')).toBe(1)
    expect(score(r, '\\sqrt{12}')).toBe(0.5)
    expect(score(r, '3\\sqrt{2}')).toBe(0)
  })
  it('wants the denominator rationalised when the key has it so', () => {
    const r: MathAnswer = { kind: 'number', value: '\\frac{2(\\sqrt{7}+\\sqrt{2})}{5}' }
    expect(score(r, '\\frac{2\\sqrt{7}+2\\sqrt{2}}{5}')).toBe(1)
    expect(score(r, '\\frac{2}{\\sqrt{7}-\\sqrt{2}}')).toBe(0.5)
  })
  it('reports garbage as unparsed, not wrong', () => {
    expect(diag(a, '\\frac{')).toBe('unparsed')
    expect(gradeFinal(a, '').answered).toBe(false)
  })
})

describe('expression answers', () => {
  it('equivalent on the key domain; the key form is required by default', () => {
    const a: MathAnswer = { kind: 'expression', value: 'x+3' }
    expect(score(a, '3+x')).toBe(1)
    expect(score(a, 'x+2')).toBe(0)
    expect(score(a, '\\frac{x^2-9}{x-3}')).toBe(0.5) // equivalent, but that is the task
  })
  it('rejects a smaller domain (2 ln x is not ln x²)', () => {
    const a: MathAnswer = { kind: 'expression', value: '\\ln x^{2}', form: 'any' }
    expect(score(a, '2\\ln|x|')).toBe(1)
    expect(score(a, '2\\ln x')).toBe(0)
  })
  it('checks factored form', () => {
    const a: MathAnswer = { kind: 'expression', value: '(x-1)(x+1)', form: 'factored' }
    expect(score(a, '(x+1)(x-1)')).toBe(1)
    expect(score(a, 'x^2-1')).toBe(0.5)
  })
  it('handles |x| from even roots', () => {
    expect(score({ kind: 'expression', value: '|x|', form: 'any' }, '\\sqrt{x^2}')).toBe(1)
    expect(score({ kind: 'expression', value: 'x', form: 'any' }, '\\sqrt{x^2}')).toBe(0)
  })
})

describe('roots', () => {
  const a: MathAnswer = { kind: 'roots', values: ['-3', '3'] }
  it('reads every usual notation', () => {
    for (const s of ['x=3 \\lor x=-3', 'x_1=-3;x_2=3', '\\{-3;3\\}', 'x\\in\\{3;-3\\}', 'S=\\{-3;3\\}']) expect(score(a, s), s).toBe(1)
  })
  it('names a lost root and an extra root', () => {
    expect(diag(a, 'x=3')).toBe('lostRoot')
    expect(diag(a, '\\{-3;3;0\\}')).toBe('extraRoot')
  })
  it('empty set', () => {
    const e: MathAnswer = { kind: 'roots', values: [] }
    expect(score(e, '\\varnothing')).toBe(1)
    expect(score(e, 'нет корней')).toBe(1)
    expect(score(e, 'x=0')).toBe(0)
  })
  it('wants roots in final form', () => {
    expect(score({ kind: 'roots', values: ['3'] }, 'x=\\log_2 8')).toBe(0.5)
    expect(score({ kind: 'roots', values: ['\\log_2 3'] }, 'x=\\log_2 3')).toBe(1)
  })
  it('readRootList refuses an equation that is not solved', () => {
    expect(readRootList('x^2=9')).toBeUndefined()
  })
})

describe('intervals', () => {
  const set = (s: string) => parseIntervalSet(s)
  it('reads interval notation and inequalities alike', () => {
    expect(sameIntervalSet(set('(2;+\\infty)'), set('x>2'))).toBe(true)
    expect(sameIntervalSet(set('[-1;3]'), set('-1\\le x\\le 3'))).toBe(true)
    expect(sameIntervalSet(set(']2;5['), set('(2;5)'))).toBe(true)
    expect(sameIntervalSet(set('(-\\infty;1)\\cup(3;+\\infty)'), set('x<1\\lor x>3'))).toBe(true)
  })
  it('distinguishes closed and open ends', () => {
    const a: MathAnswer = { kind: 'interval', value: '[1;3)' }
    expect(score(a, '[1;3)')).toBe(1)
    expect(score(a, '(1;3)')).toBe(0)
    expect(score(a, '[1;3]')).toBe(0)
  })
  it('reads MathLive output', () => {
    expect(score({ kind: 'interval', value: '[2;11)' }, '\\left\\lbrack2;11\\right)')).toBe(1)
    expect(score({ kind: 'roots', values: ['-3', '3'] }, '\\left\\lbrace-3;3\\right\\rbrace')).toBe(1)
    expect(score({ kind: 'number', value: '\\frac{1}{4}' }, '0{,}25')).toBe(1)
  })
  it('merges touching pieces', () => {
    expect(sameIntervalSet(set('[1;2]\\cup(2;3)'), set('[1;3)'))).toBe(true)
  })
})

describe('antiderivatives', () => {
  const a: MathAnswer = { kind: 'antiderivative', value: '\\frac{x^3}{3}' }
  it('accepts any constant', () => {
    expect(score(a, '\\frac{x^3}{3}+C')).toBe(1)
    expect(score(a, '\\frac{1}{3}x^3+5')).toBe(1)
    expect(score(a, 'x^3')).toBe(0)
  })
  it('ln|x| is required for 1/x', () => {
    const b: MathAnswer = { kind: 'antiderivative', value: '\\ln|x|' }
    expect(score(b, '\\ln|x|+C')).toBe(1)
    expect(score(b, '\\ln x+C')).toBe(0)
  })
})

describe('findRoots', () => {
  it('finds simple, double and transcendental roots, skips poles', () => {
    expect(findRoots((x) => x * x - 9, -20, 20).map((r) => Math.round(r * 1e6) / 1e6)).toEqual([-3, 3])
    expect(findRoots((x) => (x - 2) ** 2, -20, 20).map((r) => Math.round(r * 1e4) / 1e4)).toEqual([2])
    expect(findRoots((x) => 2 ** x - 8, -20, 20).map((r) => Math.round(r * 1e6) / 1e6)).toEqual([3])
    expect(findRoots((x) => 1 / x, -20, 20)).toEqual([])
  })
})

describe('worked solutions: the first faulty line', () => {
  const quad: MathStepsItem = {
    id: 's1', subjectId: 'math', topicId: 't', difficulty: 'basic', status: 'approved', lang: 'ru',
    prompt: '', source: { page: 1 }, type: 'mathSteps', start: 'x^2-5x+6=0', answer: { kind: 'roots', values: ['2', '3'] },
  }
  it('a correct solution scores 1', () => {
    expect(gradeMathSteps(quad, ['D=25-24=1', 'x_1=\\frac{5-1}{2};x_2=\\frac{5+1}{2}', 'x=2 \\lor x=3']).score).toBe(1)
    expect(gradeMathSteps(quad, ['(x-2)(x-3)=0', 'x=2 \\lor x=3']).score).toBe(1)
  })
  it('names a wrong side computation', () => {
    const g = gradeMathSteps(quad, ['D=25-24=2', 'x=2 \\lor x=3'])
    expect(g.diagnosis).toMatchObject({ step: 1, kind: 'wrongComputation' })
  })
  it('names the line where a root is lost', () => {
    const g = gradeMathSteps(quad, ['(x-2)(x-3)=0', '(x-2)(x+3)=0', 'x=2 \\lor x=-3'])
    expect(g.diagnosis).toMatchObject({ step: 2, kind: 'lostRoot', value: '3' })
    expect(g.score).toBeGreaterThan(0)
    expect(g.score).toBeLessThan(1)
  })
  it('allows a consequence (squaring) when the extra root is dropped, flags it when kept', () => {
    const irr: MathStepsItem = { ...quad, start: '\\sqrt{x+2}=x', answer: { kind: 'roots', values: ['2'] } }
    expect(gradeMathSteps(irr, ['x+2=x^2', 'x^2-x-2=0', 'x=2 \\lor x=-1', 'x=2']).score).toBe(1)
    const kept = gradeMathSteps(irr, ['x+2=x^2', 'x^2-x-2=0', 'x=2 \\lor x=-1'])
    expect(kept.diagnosis).toMatchObject({ step: 1, kind: 'extraRoot', value: '-1' })
  })
  it('accepts a substitution and a disjunction of equations', () => {
    const ex: MathStepsItem = { ...quad, start: '4^x-3\\cdot 2^x+2=0', answer: { kind: 'roots', values: ['0', '1'] } }
    expect(gradeMathSteps(ex, ['t=2^x', 't^2-3t+2=0', '2^x=1 \\lor 2^x=2', 'x=0 \\lor x=1']).score).toBe(1)
    expect(gradeMathSteps(ex, ['2^x=1', 'x=0']).diagnosis).toMatchObject({ step: 1, kind: 'lostRoot', value: '1' })
  })
  it('expression chains: the first non-equivalent rewrite', () => {
    const simp: MathStepsItem = { ...quad, start: '\\frac{x^2-9}{x-3}', answer: { kind: 'expression', value: 'x+3' } }
    expect(gradeMathSteps(simp, ['\\frac{(x-3)(x+3)}{x-3}', 'x+3']).score).toBe(1)
    expect(gradeMathSteps(simp, ['\\frac{(x-3)(x-3)}{x-3}', 'x-3']).diagnosis).toMatchObject({ step: 1, kind: 'notEquivalent' })
  })
  it('number chains', () => {
    const num: MathStepsItem = { ...quad, start: '\\log_2 32-\\log_2 4', answer: { kind: 'number', value: '3' } }
    expect(gradeMathSteps(num, ['\\log_2\\frac{32}{4}', '\\log_2 8', '3']).score).toBe(1)
    expect(gradeMathSteps(num, ['\\log_2 28', '3']).diagnosis).toMatchObject({ step: 1, kind: 'notEquivalent' })
  })
})

describe('spellings students really type (values as MathLive returns them)', () => {
  const two: MathAnswer = { kind: 'roots', values: ['2', '3'] }
  const pm: MathAnswer = { kind: 'roots', values: ['-3', '3'] }
  it('reads Cyrillic look-alikes of a Russian keyboard', () => {
    expect(score(two, 'х=2;х=3')).toBe(1)
    expect(score({ kind: 'expression', value: 'x^2' }, 'х^2')).toBe(1)
    expect(score({ kind: 'interval', value: '(2;+\\infty)' }, 'х>2')).toBe(1)
    expect(score({ kind: 'antiderivative', value: '\\sin x' }, '\\sin x+С')).toBe(1)
  })
  it('reads x1, "или", "и", "sau" and "нет корней" without spaces', () => {
    for (const s of ['x1=2;x2=3', 'х1=2;х2=3', 'x=2илиx=3', 'x=2иx=3', 'x=2saux=3', 'x=2șix=3', 'x=2\\land x=3']) expect(score(two, s), s).toBe(1)
    expect(score({ kind: 'roots', values: [] }, 'неткорней')).toBe(1)
    expect(score({ kind: 'interval', value: '(-\\infty;1)\\cup(3;+\\infty)' }, 'х<1илих>3')).toBe(1)
  })
  it('expands ± into both roots, and a wrong ± stays wrong', () => {
    for (const s of ['x=\\pm3', '\\pm3', 'x=±3', 'x_{1{,}2}=\\pm3', '\\left\\lbrace\\pm3\\right\\rbrace']) expect(score(pm, s), s).toBe(1)
    expect(score({ kind: 'roots', values: ['1+\\sqrt{2}', '1-\\sqrt{2}'] }, 'x=1\\pm\\sqrt2')).toBe(1)
    expect(diag(two, 'x=\\pm2')).toBe('lostRoot')
    expect(diag({ kind: 'roots', values: ['3'] }, 'x=\\pm3')).toBe('extraRoot')
  })
  it('reads tg, ctg, a pasted √ and a doubled log subscript', () => {
    expect(score({ kind: 'antiderivative', value: '-\\cot x' }, '-\\operatorname{\\mathrm{ctg}}x+C')).toBe(1)
    expect(score({ kind: 'number', value: '3\\sqrt{2}' }, '3\\surd2')).toBe(1)
    expect(score({ kind: 'number', value: '\\log_2 3' }, '\\log_{_2}3')).toBe(1)
  })
  it('2,3 is one number, never guessed to be two roots', () => {
    expect(readRootList('2{,}3')).toEqual([2.3])
  })
  it('an unsolved equation is a missing answer; unknown words are unreadable', () => {
    expect(diag(two, 'x^2=9')).toBe('noFinalAnswer')
    expect(diag(two, 'не знаю')).toBe('unparsed')
    expect(diag({ kind: 'number', value: '3' }, 'три')).toBe('unparsed')
  })
  it('ignores a unit written after a number', () => {
    for (const s of ['55°', '55^\\circ', '55^{\\circ}', '55\\degree']) expect(score({ kind: 'number', value: '55' }, s), s).toBe(1)
    for (const s of ['8см', '8 cm', '8\\,cm']) expect(score({ kind: 'number', value: '8' }, s), s).toBe(1)
    expect(score({ kind: 'number', value: '4\\sqrt{3}' }, '4\\sqrt{3}см')).toBe(1)
    expect(score({ kind: 'number', value: '55' }, '54°')).toBe(0)
  })
})
