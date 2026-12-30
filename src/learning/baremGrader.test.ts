import { describe, it, expect } from 'vitest'
import { normalizeForMatch, gradeShortDeterministic, totalsOf, parseBaremResponse, gradeDeterministicCriterion } from './baremGrader'
import type { ExamItem, BaremResult } from '@/types'

const shortItem: ExamItem = {
  id: 'pr26-2',
  order: 2,
  type: 'short',
  maxPoints: 4,
  prompt: 'sinonime/antonime',
  baremRule: '1 p. per cuvânt',
  acceptedAnswers: ['muncitor', 'a respecta', 'fals', 'slab'],
}

describe('normalizeForMatch', () => {
  it('lowercases, trims, strips diacritics and punctuation', () => {
    expect(normalizeForMatch('  Fáls. ')).toBe('fals')
    expect(normalizeForMatch('A Respecta')).toBe('a respecta')
  })
})

describe('gradeShortDeterministic', () => {
  it('awards one point per distinct accepted token, capped at maxPoints', () => {
    const r = gradeShortDeterministic(shortItem, 'muncitor\na respecta\nfals\nslab')
    expect(r.awarded).toBe(4)
    expect(r.mode).toBe('deterministic')
    expect(r.max).toBe(4)
  })

  it('ignores diacritics and duplicates, never exceeds maxPoints', () => {
    const r = gradeShortDeterministic(shortItem, 'muncitor, muncitor, fáls')
    expect(r.awarded).toBe(2)
  })

  it('caps awarded at maxPoints when more distinct tokens match than the maximum', () => {
    const capped: ExamItem = { ...shortItem, maxPoints: 2 }
    const r = gradeShortDeterministic(capped, 'muncitor\na respecta\nfals\nslab')
    expect(r.awarded).toBe(2)
  })

  it('treats a slash as a token delimiter', () => {
    const r = gradeShortDeterministic(shortItem, 'muncitor/fals')
    expect(r.awarded).toBe(2)
  })

  it('gives zero with a comment when nothing matches', () => {
    const r = gradeShortDeterministic(shortItem, 'xyz')
    expect(r.awarded).toBe(0)
    expect(r.perCriterion[0]!.comment.length).toBeGreaterThan(0)
  })
})

describe('totalsOf', () => {
  it('sums awarded and max across results', () => {
    const results: BaremResult[] = [
      { itemId: 'a', perCriterion: [], awarded: 3, max: 4, advice: '', mode: 'llm' },
      { itemId: 'b', perCriterion: [], awarded: 2, max: 2, advice: '', mode: 'deterministic' },
    ]
    expect(totalsOf(results)).toEqual({ totalAwarded: 5, totalMax: 6 })
  })
})

const openItem: ExamItem = {
  id: 'pr26-9',
  order: 9,
  type: 'open',
  maxPoints: 5,
  prompt: 'felicitare',
  baremRule: 'sub-criterii',
  subCriteria: [
    { id: 'adresare', title: { ro: 'Adresare' }, maxPoints: 1, rule: '' },
    { id: 'ocazie', title: { ro: 'Ocazia' }, maxPoints: 1, rule: '' },
    { id: 'urare', title: { ro: 'Urare' }, maxPoints: 2, rule: '' },
    { id: 'asezare', title: { ro: 'Așezare' }, maxPoints: 1, rule: '' },
  ],
}

describe('parseBaremResponse', () => {
  it('parses JSON, clamps awarded to each sub-criterion max, sums total', () => {
    const raw = JSON.stringify({
      perCriterion: [
        { id: 'adresare', awarded: 1, comment: 'ok' },
        { id: 'ocazie', awarded: 1, comment: 'ok' },
        { id: 'urare', awarded: 5, comment: 'peste max' }, // clamps to 2
        { id: 'asezare', awarded: 1, comment: 'ok' },
      ],
      advice: 'Bun lucru.',
    })
    const r = parseBaremResponse(raw, openItem)
    expect(r.mode).toBe('llm')
    expect(r.awarded).toBe(5)
    expect(r.max).toBe(5)
    expect(r.perCriterion.find((c) => c.id === 'urare')?.awarded).toBe(2)
    expect(r.advice).toBe('Bun lucru.')
  })

  it('tolerates ```json fences', () => {
    const raw = '```json\n{"perCriterion":[{"id":"adresare","awarded":1,"comment":"x"}],"advice":"a"}\n```'
    const r = parseBaremResponse(raw, openItem)
    expect(r.awarded).toBe(1)
  })

  it('throws on invalid JSON so the service can fall back', () => {
    expect(() => parseBaremResponse('not json', openItem)).toThrow()
  })

  it('throws when the response has no perCriterion scores (so the service falls back)', () => {
    const raw = JSON.stringify({ advice: 'fără note' })
    expect(() => parseBaremResponse(raw, openItem)).toThrow()
  })

  it('grades a single-criterion open item against item.maxPoints', () => {
    const single: ExamItem = { ...openItem, subCriteria: undefined, maxPoints: 3, id: 'pr26-1' }
    const raw = JSON.stringify({ perCriterion: [{ id: 'pr26-1', awarded: 9, comment: 'x' }], advice: 'a' })
    const r = parseBaremResponse(raw, single)
    expect(r.awarded).toBe(3) // clamped to maxPoints
  })
})

describe('gradeShortDeterministic — answerSlots (position by position)', () => {
  const item: ExamItem = {
    id: 'slots', order: 1, type: 'short', maxPoints: 4, prompt: 'A, B, C, D', baremRule: '',
    answerSlots: [['месопотамия', 'междуречье'], ['китай'], ['египет'], ['индия']],
  }

  it('full marks for every position right, any accepted variant, case and spacing ignored', () => {
    expect(gradeShortDeterministic(item, ' Междуречье ,Китай;  египет\nИндия').awarded).toBe(4)
  })

  it('a right name in the wrong position earns nothing', () => {
    expect(gradeShortDeterministic(item, 'китай, месопотамия, египет, индия').awarded).toBe(2)
  })

  it('missing positions earn nothing, extra ones are ignored', () => {
    expect(gradeShortDeterministic(item, 'месопотамия').awarded).toBe(1)
    expect(gradeShortDeterministic(item, 'месопотамия, китай, египет, индия, рим').awarded).toBe(4)
  })

  it('points are shared equally between positions', () => {
    expect(gradeShortDeterministic({ ...item, maxPoints: 2 }, 'месопотамия, китай').awarded).toBe(1)
  })
})

describe('gradeDeterministicCriterion', () => {
  const points = (answer: string, accepted = '9√2π') => gradeDeterministicCriterion({ id: 'final', maxPoints: 1 }, [accepted], answer).awarded

  it('finds the answer at the end of a written-out solution', () => {
    expect(points('9√2π')).toBe(1)
    expect(points('R = 3\nG = 3√2\nS = πRG = 9√2π см²')).toBe(1)
    expect(points('R = 3, G = 3√2\nОтвет: 9π√2 см².')).toBe(1)
    expect(points('ln(m²+4) = ln 8\nОтвет: m = 2', '2')).toBe(1)
  })

  it('does not reward a wrong ending, a right number in the middle, or several answers', () => {
    expect(points('S = 9√2π\nОтвет: 18π')).toBe(0)
    expect(points('m² = 4\nm = -2 или m = 2', '2')).toBe(0)
    expect(points('')).toBe(0)
  })
})
