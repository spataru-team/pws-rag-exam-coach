import { describe, expect, it } from 'vitest'
import { getTopics, listSubjects } from '@/data/subjectRegistry'
import { TITLES_RO } from './titlesRo'

const digits = (s: string) => (s.match(/\d{4}/g) ?? []).join(' ')

describe('Romanian titles', () => {
  it('cover every module and topic, except the English lessons, which keep the textbook’s own titles', () => {
    for (const s of listSubjects()) {
      for (const x of [...(s.modules ?? []), ...(s.id === 'english' ? [] : getTopics(s.id))]) {
        expect(x.title.ro, x.id).toBeTruthy()
        expect(x.title.ro, x.id).not.toMatch(/[Ѐ-ӿşţ]/) // no Cyrillic, comma-below ș and ț only
      }
    }
  })
  // The two editions of the grade 11 history textbook print different years in these headings.
  it('belong to existing modules and topics, with the same years as in the Russian titles', () => {
    const all = new Map(listSubjects().flatMap((s) => [...(s.modules ?? []), ...getTopics(s.id)]).map((x) => [x.id, x]))
    for (const [id, ro] of Object.entries(TITLES_RO)) {
      expect(all.has(id), id).toBe(true)
      if (id !== 'hist11-m2-t9' && id !== 'hist11-m2-t11') expect(digits(ro), id).toBe(digits(all.get(id)!.title.ru ?? ''))
    }
  })
})
