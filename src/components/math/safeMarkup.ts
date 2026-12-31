/**
 * Keeps only what MathLive's formula markup consists of. Tutor replies are written by a language
 * model that has read the student's text, so a formula from it may carry anything; the string is
 * parsed in an inert document and every other element and attribute is dropped.
 */
const TAGS = new Set(['span', 'svg', 'path', 'line', 'g', 'rect'])
const ATTRS = new Set(['class', 'style', 'aria-hidden', 'width', 'height', 'viewbox', 'preserveaspectratio', 'd', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'transform'])

export function safeMarkup(markup: string): string {
  const body = new DOMParser().parseFromString(markup, 'text/html').body
  for (const el of Array.from(body.querySelectorAll('*'))) {
    if (!TAGS.has(el.tagName.toLowerCase())) {
      el.remove()
      continue
    }
    for (const a of Array.from(el.attributes)) {
      if (!ATTRS.has(a.name.toLowerCase()) || /url\(|position:\s*fixed/i.test(a.value)) el.removeAttribute(a.name)
    }
  }
  return body.innerHTML
}
