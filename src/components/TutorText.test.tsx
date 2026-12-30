import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { TutorText } from './TutorText'
import { plainText } from '@/a11y/plainText'

const html = (text: string) => renderToStaticMarkup(<TutorText text={text} />)

describe('TutorText', () => {
  it('renders headings, bold, italics and lists without raw marks', () => {
    const h = html('### Разбор\n\n**Верно:** дата *1812* года.\n- первое\n  - второе\n1. **шаг** один')
    expect(h).toContain('<h3')
    expect(h).toContain('<strong>Верно:</strong>')
    expect(h).toContain('<em>1812</em>')
    expect(h).toContain('<strong>шаг</strong>')
    expect(h).not.toMatch(/\*|###/)
  })
  it('keeps multiplication, citations and unfinished marks as they are', () => {
    for (const s of ['2*3*4 = 24', 'a * b * c', 'источник [#hist-12_3]', '**не закрыто', 'snake_case_name']) expect(html(s)).toContain(s)
  })
  it('never turns a reply into HTML', () => {
    expect(html('**<img src=x onerror=alert(1)>**')).not.toContain('<img')
  })
  it('gives speech plain text', () => {
    expect(plainText('### Тема\n- **раз**\n2*3')).toBe('Тема\nраз\n2*3')
  })
})
