import { describe, it, expect } from 'vitest'
import { assertUniqueChunkIds } from './seed-packs'

describe('assertUniqueChunkIds', () => {
  it('accepts distinct ids, including a tagged second book', () => {
    expect(() =>
      assertUniqueChunkIds('english', [
        { id: 'english-10-en-001' },
        { id: 'english-10-en-a2-001' },
      ]),
    ).not.toThrow()
  })

  it('refuses two books numbered the same way and names the ids', () => {
    expect(() =>
      assertUniqueChunkIds('english', [
        { id: 'english-10-en-001' },
        { id: 'english-10-en-002' },
        { id: 'english-10-en-001' },
      ]),
    ).toThrow(/english: 1 duplicate chunk id\(s\), e\.g\. english-10-en-001/)
  })
})
