import { useEffect, useState } from 'react'
import { loadMathLive, mathLiveEnabled } from './mathlive'
import { safeMarkup } from './safeMarkup'

type Convert = (latex: string) => string
let convert: Convert | undefined

/**
 * Text with `$…$` LaTeX fragments, rendered as formulas once MathLive has loaded (shown as code
 * until then). Only for item text written by the authors — never pass student input here: the
 * formula markup is inserted as HTML.
 */
export function MathText({ text }: { text: string }) {
  useConverter(text.includes('$'))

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

/** One formula written by a language model: the same rendering, but the markup is filtered. */
export function UntrustedFormula({ latex }: { latex: string }) {
  useConverter(true)
  const html = convert && untrustedMarkup(convert, latex)
  return html ? <span role="math" aria-label={latex} dangerouslySetInnerHTML={{ __html: html }} /> : <code>{latex}</code>
}

/** MathLive throws on some input (e.g. a script link in \href); such a formula stays as code. */
function untrustedMarkup(toMarkup: Convert, latex: string): string | undefined {
  try {
    return safeMarkup(toMarkup(latex))
  } catch {
    return undefined
  }
}

/** Loads MathLive when a text needs it and re-renders the component once it is there. */
function useConverter(needed: boolean): void {
  const [, setLoaded] = useState(convert !== undefined)
  useEffect(() => {
    if (convert || !needed || !mathLiveEnabled()) return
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
  }, [needed])
}
