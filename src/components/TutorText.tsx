import type { ReactNode } from 'react'

/**
 * Tutor replies as readable text. Language models answer in light Markdown; only what they really
 * use is supported: headings, bold, italics, code and lists. Everything becomes React text nodes,
 * never HTML, so a reply cannot inject markup. Anything unknown is shown as it came.
 */
const INLINE = /(\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|(?<![\p{L}\p{N}*])\*[^*\s](?:[^*\n]*[^*\s])?\*(?![\p{L}\p{N}*]))/u

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((p, i) => {
    if (i % 2 === 0) return p
    if (p.startsWith('**') || p.startsWith('__')) return <strong key={i}>{inline(p.slice(2, -2))}</strong>
    if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>
    return <em key={i}>{p.slice(1, -1)}</em>
  })
}

const HEADING = /^\s{0,3}#{1,6}\s+(.+?)\s*#*$/
const BULLET = /^(\s*)[-*•]\s+(.+)$/
const NUMBER = /^(\s*)(\d+)[.)]\s+(.+)$/

export function TutorText({ text }: { text: string }) {
  const indent = (s: string) => ({ margin: '0.25rem 0', paddingLeft: `${1.4 + Math.min(s.length, 6) * 0.4}rem`, textIndent: '-1.2rem' })
  return (
    <div data-tutor-text>
      {text.trim().split(/\r?\n/).map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: '0.6rem' }} />
        if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) return <hr key={i} />
        const h = HEADING.exec(line)
        if (h) return <h3 key={i} style={{ margin: '0.8rem 0 0.3rem' }}>{inline(h[1]!)}</h3>
        const b = BULLET.exec(line)
        if (b) return <p key={i} style={indent(b[1]!)}>•&nbsp; {inline(b[2]!)}</p>
        const n = NUMBER.exec(line)
        if (n) return <p key={i} style={indent(n[1]!)}>{n[2]}.&nbsp;{inline(n[3]!)}</p>
        return <p key={i} style={{ margin: '0.25rem 0' }}>{inline(line)}</p>
      })}
    </div>
  )
}
