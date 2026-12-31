import type { ReactNode } from 'react'
import { UntrustedFormula } from './math/MathText'

/**
 * Tutor replies as readable text. Language models answer in light Markdown; only what they really
 * use is supported: headings, bold, italics, code and lists. Everything becomes React text nodes,
 * never HTML, so a reply cannot inject markup (formulas go through a filter, see safeMarkup).
 * Anything unknown is shown as it came.
 */
const INLINE = /(\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|(?<![\p{L}\p{N}*])\*[^*\s](?:[^*\n]*[^*\s])?\*(?![\p{L}\p{N}*]))/u

/** LaTeX as models write it: \(…\), \[…\], $$…$$, and $…$ unless it looks like a sum of money. */
const FORMULA = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\$(?![\s\d.,]+\s)(\S|\S[^$\n]*?\S)\$(?!\d)/g
/** A formula's place while the Markdown marks are read: its own `_` and `*` must not count as marks. */
const SLOT = /\uE000(\d+)\uE001/

function inline(text: string, formulas: string[]): ReactNode[] {
  return text.split(INLINE).map((p, i) => {
    if (i % 2 === 0) {
      return p.split(SLOT).map((q, k) => (k % 2 === 0 ? q : <UntrustedFormula key={`${i}-${k}`} latex={formulas[Number(q)] ?? ''} />))
    }
    if (p.startsWith('**') || p.startsWith('__')) return <strong key={i}>{inline(p.slice(2, -2), formulas)}</strong>
    if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1).replace(new RegExp(SLOT, 'g'), (_, k: string) => formulas[Number(k)] ?? '')}</code>
    return <em key={i}>{inline(p.slice(1, -1), formulas)}</em>
  })
}

const HEADING = /^\s{0,3}#{1,6}\s+(.+?)\s*#*$/
const BULLET = /^(\s*)[-*•]\s+(.+)$/
const NUMBER = /^(\s*)(\d+)[.)]\s+(.+)$/

export function TutorText({ text }: { text: string }) {
  const indent = (s: string) => ({ margin: '0.25rem 0', paddingLeft: `${1.4 + Math.min(s.length, 6) * 0.4}rem`, textIndent: '-1.2rem' })
  const formulas: string[] = []
  const marked = text.replace(/[\uE000\uE001]/g, '').replace(FORMULA, (_, ...m: (string | undefined)[]) => {
    formulas.push((m[0] ?? m[1] ?? m[2] ?? m[3] ?? '').replace(/\s+/g, ' ').trim())
    return `\uE000${formulas.length - 1}\uE001`
  })
  return (
    <div data-tutor-text>
      {marked.trim().split(/\r?\n/).map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: '0.6rem' }} />
        if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) return <hr key={i} />
        const h = HEADING.exec(line)
        if (h) return <h3 key={i} style={{ margin: '0.8rem 0 0.3rem' }}>{inline(h[1]!, formulas)}</h3>
        const b = BULLET.exec(line)
        if (b) return <p key={i} style={indent(b[1]!)}>•&nbsp; {inline(b[2]!, formulas)}</p>
        const n = NUMBER.exec(line)
        if (n) return <p key={i} style={indent(n[1]!)}>{n[2]}.&nbsp;{inline(n[3]!, formulas)}</p>
        return <p key={i} style={{ margin: '0.25rem 0' }}>{inline(line, formulas)}</p>
      })}
    </div>
  )
}
