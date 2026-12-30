import { describe, it, expect } from 'vitest'
import type { TextItem } from 'pdfjs-dist/types/src/display/api'
import { cleanLine, appendLine, columnBlocks, pageColumns, reconstructLines, splitColumns, pagesFromItems } from './ingest-pdf'

const item = (str: string, x: number, y: number, width = 200) =>
  ({ str, transform: [1, 0, 0, 1, x, y], width }) as unknown as TextItem

describe('two-column pages', () => {
  it('reads the left column top to bottom, then the right one', () => {
    const items: TextItem[] = []
    for (let i = 0; i < 12; i++) {
      items.push(item(`L${i}`, 50, 800 - i * 20), item(`R${i}`, 320, 801 - i * 20))
    }
    const lines = splitColumns(items, 600).flatMap((c) => reconstructLines(c))
    expect(lines.slice(0, 3)).toEqual(['L0', 'L1', 'L2'])
    expect(lines.slice(12, 14)).toEqual(['R0', 'R1'])
  })

  it('keeps single-column pages (wide lines crossing the middle) as they are', () => {
    const items = Array.from({ length: 25 }, (_, i) => item(`line ${i}`, 50, 800 - i * 20, 480))
    expect(splitColumns(items, 600)).toHaveLength(1)
  })
})

describe('--single-column (math books)', () => {
  // A formula line arrives as many small items; half of them start right of the middle,
  // none crosses it, so the two-column detector splits every line in two.
  const mathPage = () =>
    Array.from({ length: 12 }, (_, i) =>
      Array.from({ length: 10 }, (_, k) => item(`t${i}.${k}`, 50 + k * 50, 800 - i * 20, 40)),
    ).flat()

  it('the detector mistakes a formula page for two columns', () => {
    expect(splitColumns(mathPage(), 600)).toHaveLength(2)
  })
  it('with the flag the page stays whole and lines stay whole', () => {
    const cols = pageColumns(mathPage(), 600, 'single')
    expect(cols).toHaveLength(1)
    expect(reconstructLines(cols[0]!)[0]).toBe('t0.0 t0.1 t0.2 t0.3 t0.4 t0.5 t0.6 t0.7 t0.8 t0.9')
  })
})

describe('--column-blocks (math books with mixed layout)', () => {
  const read = (items: TextItem[]) => pageColumns(items, 600, 'blocks').flatMap((c) => reconstructLines(c))

  it('reads full-width theory in place and a two-column exercise block column by column', () => {
    const items: TextItem[] = []
    for (let i = 0; i < 3; i++) items.push(item(`theory ${i}`, 50, 800 - i * 20, 480))
    // right column baselines sit 2pt lower: rows rarely line up exactly in real books
    for (let i = 0; i < 8; i++) items.push(item(`L${i}`, 50, 700 - i * 20, 220), item(`R${i}`, 320, 698 - i * 20, 220))
    items.push(item('closing line', 50, 500, 480))
    expect(read(items)).toEqual([
      'theory 0', 'theory 1', 'theory 2',
      'L0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7',
      'R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7',
      'closing line',
    ])
  })

  it('keeps formula lines whole when their gaps do not line up', () => {
    // each line is many small items, the gaps fall at different places from line to line
    const items = Array.from({ length: 10 }, (_, i) =>
      Array.from({ length: 8 }, (_, k) => item(`f${i}.${k}`, 50 + k * 60 + (i % 3) * 17, 800 - i * 20, 52)),
    ).flat()
    const lines = read(items)
    expect(lines).toHaveLength(10)
    expect(lines[0]).toBe('f0.0 f0.1 f0.2 f0.3 f0.4 f0.5 f0.6 f0.7')
  })

  it('does not split a short block (under 6 rows)', () => {
    const items: TextItem[] = []
    for (let i = 0; i < 4; i++) items.push(item(`a${i}`, 50, 800 - i * 20, 200), item(`b${i}`, 320, 800 - i * 20, 200))
    for (let i = 0; i < 3; i++) items.push(item(`wide ${i}`, 50, 600 - i * 20, 480))
    expect(columnBlocks(items, 600)[0]).toHaveLength(8) // the 4 rows stay one block
    expect(read(items).slice(0, 2)).toEqual(['a0 b0', 'a1 b1'])
  })
})

describe('hyphenation', () => {
  it('joins a word split across lines, keeps real hyphens and new sentences', () => {
    expect(appendLine('экономиче-', 'ской деятельности')).toBe('экономической деятельности')
    expect(appendLine('alb-', 'Negru')).toBe('alb-\nNegru')
    expect(appendLine('Конец.', 'начало')).toBe('Конец.\nначало')
    expect(appendLine('', 'первая')).toBe('первая')
  })

  it('joins a split word whose hyphen came as a separate text item ("дей -" + "ствий")', () => {
    expect(appendLine('военных дей -', 'ствий в борьбе')).toBe('военных действий в борьбе')
    expect(appendLine('identită -', 'ţii naţionale', 'ro')).toBe('identităţii naţionale')
    expect(appendLine('Москва -', 'Столица')).toBe('Москва -\nСтолица')
    expect(appendLine('слово - ', 'дальше')).toBe('слово - \nдальше')
  })

  it('keeps a spaced hyphen in English, where it is a dash ("they have - arena")', () => {
    expect(appendLine('the job they have -', 'arena', 'en')).toBe('the job they have -\narena')
  })
})

describe('--items (pages prepared by math_layout.py)', () => {
  it('keeps whole formulas in their line, top of the page first', () => {
    const item = (str: string, x: number, y: number) => ({ str, x, y, w: 40, size: 11 })
    const pages = pagesFromItems(
      [
        { page: 1, width: 580, height: 765, items: [item('cover', 100, 50)] },
        { page: 2, width: 580, height: 765, items: [item('V=(1/3)πR²H', 200, 120), item('Объем конуса:', 100, 100), item('(2)', 500, 120)] },
      ],
      1,
      'blocks',
    )
    expect(pages).toEqual([{ page: 2, lines: ['Объем конуса:', 'V=(1/3)πR²H (2)'] }])
  })
})

describe('Romanian text', () => {
  it('keeps two diacritics in a row, drops longer icon noise, and uses comma-below letters', () => {
    expect(cleanLine('Modul de viață și fațada', 'ro')).toBe('Modul de viață și fațada')
    expect(cleanLine('ăţșțȚĂț Rezolvaţi ecuaţia', 'ro')).toBe('Rezolvați ecuația')
    expect(cleanLine('ăț Реши', 'ru')).toBe('Реши')
  })
  it('joins a word split by a soft hyphen', () => {
    expect(appendLine('ansamblul repre\u00AD', 'zentativ', 'ro')).toBe('ansamblul reprezentativ')
    expect(cleanLine('cu\u00ADnoscută', 'ro')).toBe('cunoscută')
  })
})
