import { describe, expect, it } from 'vitest'
import { diffManifest, type ManifestEntry } from './fetch-textbooks'

const book = (id: string, filename: string): ManifestEntry =>
  ({ id, grade: 10, subject: 'math', subjectRaw: 'Matematica', language: 'ru', year: 2025, filename, url: '' })

describe('diffManifest', () => {
  it('names the new edition and the withdrawn one, and nothing else', () => {
    const kept = book('675', 'kept.pdf')
    expect(diffManifest([kept, book('27', 'old.pdf')], [kept, book('717', 'new.pdf')])).toEqual([
      '+ grade 10, id 717: new.pdf',
      '- grade 10, id 27: old.pdf',
    ])
    expect(diffManifest([kept], [kept])).toEqual([])
  })
})
