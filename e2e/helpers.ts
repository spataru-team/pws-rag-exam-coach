import { expect, type Page } from '@playwright/test'

export type Lang = 'en' | 'ru' | 'ro'

const LANGUAGE_BUTTON: Record<Lang, RegExp> = {
  en: /^(English|Английский|Engleză)$/,
  ru: /^(Russian|Русский|Rusă)$/,
  ro: /^(Romanian|Румынский|Română)$/,
}

export interface OnboardOptions {
  lang?: Lang
  grade: number
  profile?: 'real' | 'umanist'
  /** Subject button text in the chosen interface language. */
  subject: string
}

/** Goes through the 3-step onboarding. Starts from a fresh browser context (empty storage). */
export async function onboard(page: Page, o: OnboardOptions): Promise<void> {
  const lang = o.lang ?? 'en'
  await page.goto('/')
  await page.getByRole('button', { name: LANGUAGE_BUTTON[lang] }).click()
  await page.getByRole('button', { name: NEXT[lang] }).click()
  await page.getByRole('button', { name: GRADE[lang](o.grade), exact: true }).click()
  if (o.profile) await page.getByRole('button', { name: PROFILE[lang][o.profile] }).click()
  await page.getByRole('button', { name: o.subject, exact: true }).click()
  await page.getByRole('button', { name: NEXT[lang] }).click()
  await page.getByRole('button', { name: START[lang] }).click()
  await expect(page.getByRole('navigation')).toBeVisible()
}

const NEXT: Record<Lang, string> = { en: 'Next', ru: 'Далее', ro: 'Următorul' }
const START: Record<Lang, string> = { en: 'Start learning', ru: 'Начать обучение', ro: 'Începe să înveți' }
const GRADE: Record<Lang, (g: number) => string> = {
  en: (g) => `Grade ${g}`,
  ru: (g) => `${g} класс`,
  ro: (g) => `clasa a ${g}-a`,
}
const PROFILE: Record<Lang, Record<'real' | 'umanist', RegExp>> = {
  en: { real: /^Real/, umanist: /^Humanities/ },
  ru: { real: /^Реальный/, umanist: /^Гуманитарный/ },
  ro: { real: /^Real/, umanist: /^Umanist/ },
}

/** Sets a MathLive field (or its plain-input fallback) to a LaTeX value, as typing would. */
export async function setMath(page: Page, index: number, latex: string): Promise<void> {
  const field = page.locator('math-field').nth(index)
  await field.evaluate((el, v) => {
    ;(el as HTMLElement & { value: string }).value = v
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, latex)
}

const CYRILLIC = /[Ѐ-ӿ]/

/**
 * Visible interface text in Cyrillic, excluding learning content: the item cards, textbook excerpts
 * and topic material are in the language of the textbook (Russian-medium lyceums), not of the UI.
 */
export async function cyrillicUiText(page: Page): Promise<string[]> {
  return page.evaluate((src) => {
    const re = new RegExp(src)
    const skip = (el: Element | null): boolean => {
      for (let e = el; e; e = e.parentElement) {
        if (e.matches('[data-content], fieldset, math-field, select, option, [lang]:not(html)')) return true
      }
      return false
    }
    const out: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent?.trim() ?? ''
      if (!text || !re.test(text)) continue
      const el = n.parentElement
      if (!el || skip(el) || el.closest('[hidden]') || el.getClientRects().length === 0) continue
      out.push(text.slice(0, 120))
    }
    return [...new Set(out)]
  }, CYRILLIC.source)
}

/** Opens a topic check until the random draw includes `itemId` (checks sample ≈5 of the bank). */
export async function openCheckWith(page: Page, topicId: string, itemId: string): Promise<void> {
  for (let attempt = 0; attempt < 30; attempt++) {
    await page.goto(`/check?topic=${topicId}`)
    await page.locator('fieldset[data-item-id]').first().waitFor()
    if ((await page.locator(`fieldset[data-item-id="${itemId}"]`).count()) > 0) return
  }
  throw new Error(`${itemId} was never drawn for ${topicId}`)
}
