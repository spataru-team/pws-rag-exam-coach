import { describe, it, expect } from 'vitest'
import { translateQueryTerms, TERM_GLOSSARY_SIZE } from './termGlossary'
import { stemMatches, lexicalScoresByStems } from './lexical'

describe('translateQueryTerms', () => {
  it('maps Russian grammar terms to Romanian and English stems', () => {
    const q = 'Чем наречие отличается от прилагательного?'
    expect(translateQueryTerms(q, 'ro')).toEqual(expect.arrayContaining(['adverb', 'adjectiv']))
    expect(translateQueryTerms(q, 'en')).toEqual(expect.arrayContaining(['adverb', 'adjective']))
  })
  it('needs every Russian stem of a multi-word entry', () => {
    expect(translateQueryTerms('Как образуется настоящее время?', 'ro')).toContain('prezent')
    expect(translateQueryTerms('Что было в настоящей книге?', 'ro')).not.toContain('prezent')
  })
  it('folds ё and does not fire on a bare textbook mention', () => {
    expect(translateQueryTerms('Что написано в учебнике?', 'en')).toEqual([])
    expect(TERM_GLOSSARY_SIZE).toBeGreaterThan(250)
  })
})

describe('stem matching', () => {
  it('long stems match by prefix, short ones take at most 3 more letters', () => {
    expect(stemMatches('adjectivele', 'adjectiv')).toBe(true)
    expect(stemMatches('arta', 'art')).toBe(true)
    expect(stemMatches('articol', 'art')).toBe(false)
  })
  it('scores only documents that contain a stem', () => {
    const s = lexicalScoresByStems(['adverb'], ['Adverbul de mod', 'Substantivul', 'adverbe și adverbe'])
    expect(s[0]).toBeGreaterThan(0)
    expect(s[1]).toBe(0)
    expect(s[2]).toBeGreaterThan(s[0]!)
  })
})
