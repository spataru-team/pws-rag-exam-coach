/** Removes light Markdown marks, so that speech does not read "asterisk asterisk". */
export function plainText(s: string): string {
  return speakFormulas(s).replace(/^\s{0,3}#{1,6}\s+/gm, '').replace(/\*\*|__|`/g, '').replace(/^(\s*)[-*•]\s+/gm, '$1')
}

const SIGNS: Record<string, string> = { cdot: '·', times: '×', ne: '≠', neq: '≠', le: '≤', leq: '≤', ge: '≥', geq: '≥', pm: '±', pi: 'π', infty: '∞', in: '∈', Delta: 'Δ' }

/** LaTeX pieces of a tutor reply as something a voice can read: \frac{b}{2a} → b/(2a). */
function speakFormulas(s: string): string {
  const wrap = (x: string) => (/^[\w.,]$|^\d+$/.test(x) ? x : `(${x})`)
  return s.replace(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g, (_, a?: string, b?: string) =>
    (a ?? b ?? '')
      .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_m, n: string, d: string) => `${wrap(n)}/${wrap(d)}`)
      .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
      .replace(/\\([a-zA-Z]+)/g, (_m, c: string) => SIGNS[c] ?? '')
      .replace(/[{}]/g, '')
      .trim(),
  )
}
