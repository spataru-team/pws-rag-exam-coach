import { beforeAll, describe, it, expect } from 'vitest'
import { itemBank } from './index'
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
