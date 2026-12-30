/** Removes light Markdown marks, so that speech does not read "asterisk asterisk". */
export function plainText(s: string): string {
  return s.replace(/^\s{0,3}#{1,6}\s+/gm, '').replace(/\*\*|__|`/g, '').replace(/^(\s*)[-*•]\s+/gm, '$1')
}
