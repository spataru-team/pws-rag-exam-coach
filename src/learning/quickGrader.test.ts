import { describe, it, expect } from 'vitest'
import { gradeQuickItem, validateQuickItem, orderShuffle } from './quickGrader'
import type { QuickItem } from '@/types'

const base = { subjectId: 'history', topicId: 't', difficulty: 'basic', status: 'approved', lang: 'ru', prompt: 'q', source: { page: 12 } } as const

const mcq: QuickItem = { ...base, id: 'mcq', type: 'mcq', options: ['A', 'B', 'C'], correct: 1 }
const multi: QuickItem = { ...base, id: 'multi', type: 'multi', options: ['A', 'B', 'C', 'D'], correct: [0, 2] }
const match: QuickItem = { ...base, id: 'match', type: 'match', left: ['L0', 'L1', 'L2'], right: ['R0', 'R1', 'R2', 'R3'], pairs: [2, 0, 1] }
const order: QuickItem = { ...base, id: 'order', type: 'order', items: ['first', 'second', 'third', 'fourth'] }
const cloze: QuickItem = { ...base, id: 'cloze', type: 'cloze', lang: 'ro', text: 'Eu ___ elev și tu ___ elevă.', blanks: [{ accepted: ['sunt'] }, { accepted: ['ești', 'esti'] }] }
const short: QuickItem = { ...base, id: 'short', type: 'short', accepted: ['Буребиста'] }

describe('gradeQuickItem', () => {
  it('mcq: right / wrong / unanswered', () => {
    expect(gradeQuickItem(mcq, 1)).toMatchObject({ score: 1, correct: true })
    expect(gradeQuickItem(mcq, 0)).toMatchObject({ score: 0, correct: false })
    expect(gradeQuickItem(mcq, undefined)).toMatchObject({ score: 0, correct: false, answered: false })
  })

  it('multi: partial credit, wrong picks subtract, never below 0', () => {
    expect(gradeQuickItem(multi, [0, 2]).score).toBe(1)
    expect(gradeQuickItem(multi, [0]).score).toBe(0.5)
    expect(gradeQuickItem(multi, [0, 1]).score).toBe(0) // 1 right − 1 wrong
    expect(gradeQuickItem(multi, [1, 3]).score).toBe(0)
    expect(gradeQuickItem(multi, [0, 2]).correct).toBe(true)
    expect(gradeQuickItem(multi, [0, 2, 3]).correct).toBe(false)
  })

  it('match: fraction of left items matched correctly', () => {
    expect(gradeQuickItem(match, [2, 0, 1]).score).toBe(1)
    expect(gradeQuickItem(match, [2, 1, 0]).score).toBeCloseTo(1 / 3)
    expect(gradeQuickItem(match, [2, 0, 3]).correct).toBe(false)
  })

  it('order: response is the arrangement of ORIGINAL indices; fraction in the right place', () => {
    expect(gradeQuickItem(order, [0, 1, 2, 3]).score).toBe(1)
    expect(gradeQuickItem(order, [1, 0, 2, 3]).score).toBe(0.5)
    expect(gradeQuickItem(order, [3, 2, 1, 0]).correct).toBe(false)
  })

  it('cloze: per blank, diacritics-lenient by default', () => {
    expect(gradeQuickItem(cloze, ['sunt', 'ești']).score).toBe(1)
    expect(gradeQuickItem(cloze, ['Sunt ', 'esti']).score).toBe(1)
    expect(gradeQuickItem(cloze, ['este', 'ești']).score).toBe(0.5)
  })

  it('cloze with strictDiacritics: a missing diacritic is wrong, cedilla ş/ţ count as ș/ț', () => {
    const strict: QuickItem = { ...cloze, id: 'strict', strictDiacritics: true, blanks: [{ accepted: ['ești'] }], text: 'Tu ___ aici.' }
    expect(gradeQuickItem(strict, ['esti']).score).toBe(0)
    expect(gradeQuickItem(strict, ['eşti']).score).toBe(1)
    expect(gradeQuickItem(strict, ['Ești']).score).toBe(1)
  })

  it('short: lenient case/punctuation match', () => {
    expect(gradeQuickItem(short, ' буребиста. ').correct).toBe(true)
    expect(gradeQuickItem(short, 'Децебал').correct).toBe(false)
  })

  it('feedback carries the correct answer for display', () => {
    expect(gradeQuickItem(mcq, 0).expected).toBe('B')
    expect(gradeQuickItem(order, [1, 0, 2, 3]).expected).toBe('first → second → third → fourth')
  })
})

describe('validateQuickItem', () => {
  it('accepts well-formed items of every type', () => {
    for (const it2 of [mcq, multi, match, order, cloze, short]) expect(validateQuickItem(it2)).toEqual([])
  })
  it('reports concrete problems', () => {
    expect(validateQuickItem({ ...mcq, correct: 5 } as QuickItem)).toContain('mcq.correct out of range')
    expect(validateQuickItem({ ...mcq, options: ['A', 'A', 'B'] } as QuickItem)).toContain('duplicate options')
    expect(validateQuickItem({ ...multi, correct: [] } as QuickItem)).toContain('multi.correct empty')
    expect(validateQuickItem({ ...match, pairs: [0, 0, 1] } as QuickItem)).toContain('match.pairs not unique')
    expect(validateQuickItem({ ...order, items: ['x'] } as QuickItem)).toContain('order needs at least 3 items')
    expect(validateQuickItem({ ...cloze, blanks: [{ accepted: ['a'] }] } as QuickItem)).toContain('cloze: 2 gaps but 1 blanks')
    expect(validateQuickItem({ ...short, accepted: [] } as QuickItem)).toContain('short.accepted empty')
    expect(validateQuickItem({ ...mcq, source: { page: 0 } } as QuickItem)).toContain('source.page missing')
  })
})

describe('orderShuffle', () => {
  it('is a deterministic permutation per seed and never the solved order', () => {
    const p = orderShuffle(4, 'seed-1')
    expect([...p].sort()).toEqual([0, 1, 2, 3])
    expect(p).toEqual(orderShuffle(4, 'seed-1'))
    for (let i = 0; i < 30; i++) expect(orderShuffle(4, `s${i}`)).not.toEqual([0, 1, 2, 3])
  })
})

describe('hotspot items', () => {
  const item = {
    id: 'm1', subjectId: 'history', topicId: 't', difficulty: 'basic', status: 'approved', lang: 'ru',
    prompt: 'Где Месопотамия?', source: { page: 20 }, type: 'hotspot', mapId: 'ancient-east',
    regions: ['egypt', 'mesopotamia', 'indus'], correct: 1,
  } satisfies QuickItem

  it('grades the picked region; feedback names the right one with its letter', () => {
    expect(gradeQuickItem(item, 1)).toMatchObject({ score: 1, correct: true })
    const wrong = gradeQuickItem(item, 0)
    expect(wrong).toMatchObject({ score: 0, answered: true })
    expect(wrong.expected).toBe('B — Месопотамия (междуречье Тигра и Евфрата)')
  })

  it('validator catches unknown maps and regions', () => {
    expect(validateQuickItem(item)).toEqual([])
    expect(validateQuickItem({ ...item, mapId: 'nope' } as QuickItem)).toEqual(['hotspot: unknown map nope'])
    expect(validateQuickItem({ ...item, regions: ['egypt', 'atlantis'], correct: 0 } as QuickItem)).toEqual(['hotspot: unknown region atlantis'])
  })
})
