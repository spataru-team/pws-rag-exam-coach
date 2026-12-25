import type { ExamPaper, InterfaceLanguage, LocalizedText } from '@/types'

/** Picks a localized string, falling back to English then any available value. */
export function localize(
  text: LocalizedText | Partial<Record<InterfaceLanguage, string>> | undefined,
  lang: InterfaceLanguage,
): string {
  if (!text) return ''
  return text[lang] ?? text.en ?? Object.values(text)[0] ?? ''
}

/** A paper's title in the interface language when known, else in the paper's own language. */
export function paperTitle(paper: Pick<ExamPaper, 'title' | 'titleI18n'> | undefined, lang: InterfaceLanguage): string {
  if (!paper) return ''
  return paper.titleI18n?.[lang] ?? paper.title
}
