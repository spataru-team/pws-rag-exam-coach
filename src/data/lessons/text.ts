import type { Text } from './index'

/** A text in the three interface languages. */
export const L = (ru: string, en: string, ro: string): Text => ({ ru, en, ro })
/** The same text in every language: a formula, a number, an example in Romanian. */
export const same = (s: string): Text => L(s, s, s)
