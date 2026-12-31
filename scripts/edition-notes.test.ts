import { describe, expect, it } from 'vitest'
import { applyEditionNotes, loadEditionDifferences } from './edition-notes'

const chunk = (id: string, language: 'ru' | 'ro', text: string) => ({ id, subjectId: 'history', gradeLevel: 11, language, text })
const difference = {
  id: 'independence', subject: 'history', grade: 11,
  match: { ro: '14 iunie 1776' }, note: { ro: 'data corectă este 4 iulie 1776' },
}

describe('notes on places where the editions differ', () => {
  it('adds the note after the text of the book and leaves other fragments alone', () => {
    const drafts = [chunk('a', 'ro', 'La 14 iunie\n1776 se adopta'), chunk('b', 'ro', 'Altceva'), chunk('c', 'ru', '14 iunie 1776')]
    const [a, b, c] = applyEditionNotes(drafts, [difference])
    expect(a!.text).toBe('La 14 iunie\n1776 se adopta\n[Nota redactorului: data corectă este 4 iulie 1776.]')
    expect(b).toBe(drafts[1])
    expect(c).toBe(drafts[2])
  })
  it('fails when the place is gone from the book, but not when the book itself is absent', () => {
    expect(() => applyEditionNotes([chunk('b', 'ro', 'Altceva')], [difference])).toThrow('independence')
    expect(applyEditionNotes([chunk('c', 'ru', 'Другое')], [difference])).toHaveLength(1)
  })
  it('a checkout without the list builds packs as before', async () => {
    expect(await loadEditionDifferences('no/such/file.json')).toEqual([])
  })
})
