import { describe, it, expect } from 'vitest'
import type { TextItem } from 'pdfjs-dist/types/src/display/api'
import { appendLine, reconstructLines, splitColumns } from './ingest-pdf'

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

describe('hyphenation', () => {
  it('joins a word split across lines, keeps real hyphens and new sentences', () => {
    expect(appendLine('экономиче-', 'ской деятельности')).toBe('экономической деятельности')
    expect(appendLine('alb-', 'Negru')).toBe('alb-\nNegru')
    expect(appendLine('Конец.', 'начало')).toBe('Конец.\nначало')
    expect(appendLine('', 'первая')).toBe('первая')
  })
})
