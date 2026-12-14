import { describe, it, expect } from 'vitest'
import type { TextItem } from 'pdfjs-dist/types/src/display/api'
import { appendLine, pageColumns, reconstructLines, splitColumns } from './ingest-pdf'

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
    const cols = pageColumns(mathPage(), 600, true)
    expect(cols).toHaveLength(1)
    expect(reconstructLines(cols[0]!)[0]).toBe('t0.0 t0.1 t0.2 t0.3 t0.4 t0.5 t0.6 t0.7 t0.8 t0.9')
  })
})

describe('hyphenation', () => {
  it('joins a word split across lines, keeps real hyphens and new sentences', () => {
    expect(appendLine('экономиче-', 'ской деятельности')).toBe('экономической деятельности')
    expect(appendLine('alb-', 'Negru')).toBe('alb-\nNegru')
    expect(appendLine('Конец.', 'начало')).toBe('Конец.\nначало')
    expect(appendLine('', 'первая')).toBe('первая')
  })
})
