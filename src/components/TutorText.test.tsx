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
  it('shows formulas in every notation models use, untouched by the Markdown marks', () => {
    const f = (text: string) => [...html(text).matchAll(/<code>([^<]*)<\/code>/g)].map((m) => m[1]) // MathLive is off in tests: LaTeX as code
    expect(f('\\(x_0=-\\frac{b}{2a}\\) și \\(a*b*c\\)')).toEqual(['x_0=-\\frac{b}{2a}', 'a*b*c'])
    expect(f('deci\n\\[\nx_0 = 3.\n\\]\nnu')).toEqual(['x_0 = 3.'])
    expect(f('$$y=x^2$$ и $V(3;-4)$')).toEqual(['y=x^2', 'V(3;-4)'])
    expect(html('**Vârful \\(V\\)**')).toBe('<div data-tutor-text="true"><p style="margin:0.25rem 0"><strong>Vârful <code>V</code></strong></p></div>')
    expect(f('costă $5 sau $10')).toEqual([])
  })
  it('gives speech plain text', () => {
    expect(plainText('abscisa \\(x_0=-\\frac{b}{2a}\\), \\(a\\ne0\\)')).toBe('abscisa x_0=-b/(2a), a≠0')
    expect(plainText('### Тема\n- **раз**\n2*3')).toBe('Тема\nраз\n2*3')
  })
})
