import type { InterfaceLanguage, QuickItem, QuickItemTranslation, SubjectId } from '@/types'
import { history10M1En } from './en/history10-m1'
import { mathEn } from './en/math'
import { history10M1Items } from './history/grade10-m1'
import { history10M1MapItems } from './history/grade10-m1-maps'
import { history10M2Items } from './history/grade10-m2'
import { history10M3Items } from './history/grade10-m3'
import { history10M4Items } from './history/grade10-m4'
import { history10M5Items } from './history/grade10-m5'
import { history10M6Items } from './history/grade10-m6'
import { history10M7Items } from './history/grade10-m7'
import { history10M8Items } from './history/grade10-m8'
import { history10M9Items } from './history/grade10-m9'
import { history10M10Items } from './history/grade10-m10'
import { math9Items } from './math/grade9'
import { history10Ro } from './ro/history10'
import { history11Ro } from './ro/history11'
import { history12Ro } from './ro/history12'
import { math10Ro } from './ro/math10'
import { math11Ro } from './ro/math11'
import { math12Ro } from './ro/math12'
import { math9Ro } from './ro/math9'
import { romanian9Items } from './romanian/grade9'
import { romanian10M1Items } from './romanian/grade10-m1'
import { romanian10M2Items } from './romanian/grade10-m2'
import { romanian10M3Items } from './romanian/grade10-m3'
import { romanian10M4Items } from './romanian/grade10-m4'
import { history11M1Items } from './history/grade11-m1'
import { history11M2Items } from './history/grade11-m2'
import { history11M3Items } from './history/grade11-m3'
import { history11M5Items } from './history/grade11-m5'
import { history11M6Items } from './history/grade11-m6'
import { history11M8Items } from './history/grade11-m8'
import { history12M1Items } from './history/grade12-m1'
import { history12M2Items } from './history/grade12-m2'
import { history12M3Items } from './history/grade12-m3'
import { history12M4Items } from './history/grade12-m4'
import { history12M5Items } from './history/grade12-m5'
import { history12M6Items } from './history/grade12-m6'
import { history12M8Items } from './history/grade12-m8'
import { english10M1Items } from './english/grade10-m1'
import { english10M2Items } from './english/grade10-m2'
import { english10M3Items } from './english/grade10-m3'
import { english10M5Items } from './english/grade10-m5'
import { english11M1Items } from './english/grade11-m1'
import { english11M3Items } from './english/grade11-m3'
import { english11M5Items } from './english/grade11-m5'
import { english12M1Items } from './english/grade12-m1'
import { english12M3Items } from './english/grade12-m3'
import { english12M5Items } from './english/grade12-m5'
import { math10M3Items } from './math/grade10-m3'
import { math10M4Items } from './math/grade10-m4'
import { math10M4En } from './en/math10-m4'
import { math10M7Items } from './math/grade10-m7'
import { math11Items } from './math/grade11'
import { math12M1Items } from './math/grade12-m1'

/** Every quick item, all subjects. Grows module by module; see validateQuickItem for the rules. */
export const itemBank: QuickItem[] = [...history10M1Items, ...history10M1MapItems, ...history10M2Items, ...history10M3Items, ...history10M4Items, ...history10M5Items, ...history10M6Items, ...history10M7Items, ...history10M8Items, ...history10M9Items, ...history10M10Items, ...math9Items, ...romanian9Items, ...romanian10M1Items, ...romanian10M2Items, ...romanian10M3Items, ...romanian10M4Items, ...history11M1Items, ...history11M2Items, ...history11M3Items, ...history11M5Items, ...history11M6Items, ...history11M8Items, ...history12M1Items, ...history12M2Items, ...history12M3Items, ...history12M4Items, ...history12M5Items, ...history12M6Items, ...history12M8Items, ...english10M1Items, ...english10M2Items, ...english10M3Items, ...english10M5Items, ...english11M1Items, ...english11M3Items, ...english11M5Items, ...english12M1Items, ...english12M3Items, ...english12M5Items, ...math10M3Items, ...math10M4Items, ...math10M7Items, ...math11Items, ...math12M1Items]

export function itemsForSubject(subjectId: SubjectId): QuickItem[] {
  return itemBank.filter((i) => i.subjectId === subjectId)
}

/** Approved items only — what students see. */
export function approvedItemsForTopic(subjectId: SubjectId, topicId: string): QuickItem[] {
  return itemBank.filter((i) => i.subjectId === subjectId && i.topicId === topicId && i.status === 'approved')
}

/** Item translations by interface language (English demo: history 10 module 1, math prototype; Romanian: all of mathematics and history). */
const translations: Partial<Record<InterfaceLanguage, Record<string, QuickItemTranslation>>> = {
  en: { ...history10M1En, ...mathEn, ...math10M4En },
  ro: { ...math9Ro, ...math10Ro, ...math11Ro, ...math12Ro, ...history10Ro, ...history11Ro, ...history12Ro },
}

export function itemTranslation(itemId: string, lang: InterfaceLanguage): QuickItemTranslation | undefined {
  return translations[lang]?.[itemId]
}

/** Ids of the items translated into `lang`. */
export function translatedItemIds(lang: InterfaceLanguage): string[] {
  return Object.keys(translations[lang] ?? {})
}

/**
 * The item as the student sees it in interface language `lang`: its translation when one exists
 * (text and typed-answer keys replaced, `lang` set), otherwise the original in the textbook's language.
 */
export function localizeItem(item: QuickItem, lang: InterfaceLanguage): QuickItem {
  if (item.lang === lang) return item
  const tr = itemTranslation(item.id, lang)
  if (!tr) return item
  const text = { prompt: tr.prompt, explanation: tr.explanation ?? item.explanation, lang }
  switch (item.type) {
    case 'mcq':
    case 'multi':
      return { ...item, ...text, options: tr.options ?? item.options }
    case 'match':
      return { ...item, ...text, left: tr.left ?? item.left, right: tr.right ?? item.right }
    case 'order':
      return { ...item, ...text, items: tr.items ?? item.items }
    case 'cloze':
      return { ...item, ...text, text: tr.text ?? item.text, blanks: tr.blanks ?? item.blanks }
    case 'short':
      return { ...item, ...text, accepted: tr.accepted ?? item.accepted }
    default:
      return { ...item, ...text }
  }
}
