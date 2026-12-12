import { useEffect, useState } from 'react'
import { loadMathLive, mathLiveEnabled } from './mathlive'

type Convert = (latex: string) => string
let convert: Convert | undefined

/**
 * Text with `$…$` LaTeX fragments, rendered as formulas once MathLive has loaded (shown as code
 * until then). Only for item text written by the authors — never pass student input here: the
 * formula markup is inserted as HTML.
 */
export function MathText({ text }: { text: string }) {
  const [, setLoaded] = useState(convert !== undefined)
  useEffect(() => {
    if (convert || !mathLiveEnabled() || !text.includes('$')) return
    let cancelled = false
    loadMathLive()
      .then((m) => {
        convert = (s) => m.convertLatexToMarkup(s, { defaultMode: 'inline-math' })
        if (!cancelled) setLoaded(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [text])

  const parts = text.split(/(\$[^$]+\$)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (!(p.startsWith('$') && p.endsWith('$') && p.length > 2)) return <span key={i}>{p}</span>
        const latex = p.slice(1, -1)
        return convert ? (
          <span key={i} role="math" aria-label={latex} dangerouslySetInnerHTML={{ __html: convert(latex) }} />
        ) : (
          <code key={i}>{latex}</code>
        )
      })}
    </>
  )
}
