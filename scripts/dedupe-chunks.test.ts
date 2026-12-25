import { describe, it, expect } from 'vitest'
import type { ChunkDraft } from '@/data/chunks/types'
import { dedupe, overlapShare, wordSequences } from './dedupe-chunks'

const chunk = (id: string, text: string) => ({ id, text }) as unknown as ChunkDraft
const words = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}${i}`).join(' ')

describe('dedupe-chunks', () => {
  it('builds 4-word sequences without the section prefix line and one-letter tokens', () => {
    expect(wordSequences('[math · класс 10 · 2.5]\nФункция f периодична , если существует число')).toEqual([
      'функция периодична если существует',
      'периодична если существует число',
    ])
  })

  it('leaves short chunks undecided', () => {
    expect(overlapShare('a b c', new Set())).toBeNull()
  })

  it('drops a reworded copy of a kept passage and keeps new material', () => {
    const keep = [chunk('new-1', words('w', 40))]
    // the earlier edition: same passage with a few words changed, plus a passage of its own
    const edited = words('w', 40).replace('w10 ', 'x10 ').replace('w30 ', 'x30 ')
    const from = [chunk('old-1', edited), chunk('old-2', words('z', 40)), chunk('old-3', 'Ответы')]
    const { kept, dropped } = dedupe(from, keep, 0.3)
    expect(dropped.map((d) => d.id)).toEqual(['old-1'])
    expect(dropped[0]!.overlap).toBeGreaterThan(0.7)
    expect(kept.map((c) => c.id)).toEqual(['old-2', 'old-3'])
  })
})
