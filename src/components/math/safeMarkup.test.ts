// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { convertLatexToMarkup } from 'mathlive/ssr'
import { safeMarkup } from './safeMarkup'

describe('safeMarkup', () => {
  it('keeps the look of real formulas', () => {
    for (const f of ['x_0=-\\frac{b}{2a}', '\\sqrt{x^2+1}\\le 3', '\\begin{cases}x+y=7\\\\x-y=3\\end{cases}', '\\overrightarrow{AB}']) {
      const m = convertLatexToMarkup(f)
      const count = (s: string, rx: RegExp) => (s.match(rx) ?? []).length
      const safe = safeMarkup(m)
      expect(count(safe, /<(span|svg|path)/g), f).toBe(count(m, /<(span|svg|path)/g))
      expect(count(safe, / style=/g), f).toBe(count(m, / style=/g))
    }
  })
  it('drops everything a formula does not need', () => {
    const bad = '<span onclick="x()" style="background:url(//a)">a<img src=x onerror=alert(1)><a href="javascript:x">b</a><script>1</script><iframe></iframe></span>'
    expect(safeMarkup(bad)).toBe('<span>a</span>')
    for (const f of ['\\text{<img src=x onerror=alert(1)>}', '\\href{https://example.test}{x}', '\\htmlData{a=b}{x}']) expect(safeMarkup(convertLatexToMarkup(f))).not.toMatch(/<img|<a |onerror=[^&]*>|data-/)
  })
})
