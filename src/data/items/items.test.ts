import { beforeAll, describe, it, expect } from 'vitest'
import { itemBank, itemTranslation, localizeItem, translatedItemIds } from './index'
import { getSubject } from '@/data/subjectRegistry'
import { validateQuickItem, gradeQuickItem } from '@/learning/quickGrader'
import type { QuickItem } from '@/types'
import { loadMathParser } from '@/learning/math/parse'
import { answerLatex } from '@/learning/math/grade'

/** A response that should earn full marks — proves every key is self-consistent. */
function perfect(item: QuickItem) {
  switch (item.type) {
    case 'mcq': return item.correct
    case 'hotspot': return item.correct
    case 'multi': return item.correct
    case 'match': return item.pairs
    case 'order': return item.items.map((_, i) => i)
    case 'cloze': return item.blanks.map((b) => b.accepted[0]!)
    case 'short': return item.accepted[0]!
    case 'math': return item.answer.kind === 'interval' ? item.answer.value : answerLatex(item.answer)
    case 'mathSteps': return [answerLatex(item.answer)]
  }
}

// Math keys are checked with the real LaTeX reader.
beforeAll(async () => {
  await loadMathParser()
})

describe('item bank', () => {
  it('ids are unique', () => {
    const ids = itemBank.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  for (const item of itemBank) {
    it(`${item.id} is valid, points to a real topic and page, and its key earns full marks`, () => {
      expect(validateQuickItem(item)).toEqual([])
      const subject = getSubject(item.subjectId)
      const topics = subject?.topicTree ?? []
      const idx = topics.findIndex((t) => t.id === item.topicId)
      expect(idx, `unknown topic ${item.topicId}`).toBeGreaterThanOrEqual(0)
      // The cited page lies within the topic: from its first page up to (not past) the next
      // topic's first page in the same module.
      const topic = topics[idx]!
      const start = topic.metadata?.page as number | undefined
      if (start !== undefined) {
        expect(item.source.page).toBeGreaterThanOrEqual(start)
        const next = topics.slice(idx + 1).find((t) => t.moduleId === topic.moduleId)
        const end = next?.metadata?.page as number | undefined
        if (end !== undefined) expect(item.source.page).toBeLessThanOrEqual(end)
      }
      expect(gradeQuickItem(item, perfect(item)).score).toBe(1)
      // A math key must also reject a wrong answer (guards against keys that accept anything).
      if (item.type === 'math') {
        const wrong = item.answer.kind === 'interval' ? '(998;999)' : item.answer.kind === 'roots' ? 'x=999' : '999'
        expect(gradeQuickItem(item, wrong).score).toBe(0)
      }
    })
  }
})

/** `$…$` formula segments of a text, for checking that a translation keeps every formula. */
const formulas = (text: string) => [...text.matchAll(/\$[^$]+\$/g)].map((m) => m[0]).sort()
const ARRAYS = ['options', 'left', 'right', 'items', 'blanks'] as const

describe('English translations (demo modules)', () => {
  // The demo modules are translated in full: every item, including the map items.
  const demo = itemBank.filter((i) => /^(h10m1-|m10m3-|m10m4-|m10m7-|m12m1-)/.test(i.id))
  it('cover every item of the demo modules, and only real items', () => {
    expect(demo.length).toBeGreaterThan(90)
    for (const item of demo) expect(itemTranslation(item.id, 'en'), item.id).toBeDefined()
    const ids = new Set(itemBank.map((i) => i.id))
    for (const id of translatedItemIds('en')) expect(ids.has(id), id).toBe(true)
  })

  for (const item of demo) {
    it(`${item.id} in English keeps the structure, the formulas and a working key`, () => {
      const tr = itemTranslation(item.id, 'en')!
      const en = localizeItem(item, 'en')
      expect(en.lang).toBe('en')
      expect(validateQuickItem(en)).toEqual([])
      // No Russian left in what the student sees.
      expect(JSON.stringify(tr)).not.toMatch(/[\u0400-\u04FF]/)
      // Same number of options / pairs / steps / gaps as the original.
      for (const k of ARRAYS) {
        const orig = (item as unknown as Record<string, unknown[] | undefined>)[k]
        if (orig) expect((en as unknown as Record<string, unknown[]>)[k]!.length, k).toBe(orig.length)
        else expect(tr[k], `${k} is not a field of ${item.type}`).toBeUndefined()
      }
      if (item.type === 'short') expect(tr.accepted?.length, 'short needs English answers').toBeGreaterThan(0)
      if (item.type === 'cloze') expect(tr.blanks, 'cloze needs English answers').toBeDefined()
      // Math: the formulas are those of the original, untouched.
      if (item.subjectId === 'math') {
        expect(formulas(en.prompt)).toEqual(formulas(item.prompt))
        if ('options' in item && 'options' in en) expect(en.options.map(formulas)).toEqual(item.options.map(formulas))
      }
      expect(gradeQuickItem(en, perfect(en)).score).toBe(1)
    })
  }

  it('items without a translation, and the Russian interface, keep the original', () => {
    const other = itemBank.find((i) => !itemTranslation(i.id, 'en'))!
    expect(localizeItem(other, 'en')).toBe(other)
    expect(localizeItem(demo[0]!, 'ru')).toBe(demo[0])
  })
})

describe('Romanian translations (mathematics 9)', () => {
  const items = itemBank.filter((i) => i.topicId.startsWith('math9-'))
  it('cover every item, and only real items', () => {
    expect(translatedItemIds('ro').sort()).toEqual(items.map((i) => i.id).sort())
  })
  it('keep the structure, the formulas in their order, the units and a working key, with no Russian left', () => {
    const inOrder = (text: string) => text.match(/\$[^$]+\$/g) ?? []
    for (const item of items) {
      const ro = localizeItem(item, 'ro')
      expect(ro.lang, item.id).toBe('ro')
      expect(validateQuickItem(ro), item.id).toEqual([])
      expect(JSON.stringify([ro.prompt, 'options' in ro ? ro.options : []]), item.id).not.toMatch(/[\u0400-\u04FF\u015F\u0163]/)
      expect(inOrder(ro.prompt), item.id).toEqual(inOrder(item.prompt))
      expect((ro.prompt.match(/[²³]/g) ?? []).join(''), item.id).toBe((item.prompt.match(/[²³]/g) ?? []).join(''))
      if ('options' in item && 'options' in ro) expect(ro.options.map(inOrder), item.id).toEqual(item.options.map(inOrder))
      expect(gradeQuickItem(ro, perfect(ro)).score, item.id).toBe(1)
    }
  })
})
