import { describe, it, expect } from 'vitest'
import { detectScript, corpusScript, isCrossScript } from './queryLanguage'
import type { Chunk } from '@/types'

const chunk = (language: 'ru' | 'ro' | 'en'): Chunk => ({
  id: language,
  subjectId: 'romanian',
  topicId: 't',
  language,
  text: '',
  source: 'test',
  gradeLevel: 10,
  embedding: [],
})

describe('detectScript', () => {
  it('tells Cyrillic from Latin by majority of letters', () => {
    expect(detectScript('Как склоняется прилагательное bun?')).toBe('cyrl')
    expect(detectScript('Ce este articolul hotărât?')).toBe('latn')
    expect(detectScript('What is a Perfect Gerund?')).toBe('latn')
  })
  it('returns undefined when there are no letters', () => {
    expect(detectScript('1918 — 2024?')).toBeUndefined()
  })
})

describe('corpusScript / isCrossScript', () => {
  it('uses the majority declared language of the candidates', () => {
    expect(corpusScript([chunk('ro'), chunk('ro'), chunk('ru')])).toBe('latn')
    expect(corpusScript([chunk('ru')])).toBe('cyrl')
    expect(corpusScript([])).toBeUndefined()
  })
  it('flags a Russian question to a Romanian or English book only', () => {
    expect(isCrossScript('Что такое притча?', [chunk('ro')])).toBe(true)
    expect(isCrossScript('Что такое притча?', [chunk('en')])).toBe(true)
    expect(isCrossScript('Что такое притча?', [chunk('ru')])).toBe(false)
    expect(isCrossScript('What is a parable?', [chunk('ro')])).toBe(false)
    expect(isCrossScript('What is a parable?', [chunk('ru')])).toBe(true)
    expect(isCrossScript('1918', [chunk('ro')])).toBe(false)
  })
})
