import type { Locator } from '@playwright/test'
import { itemBank, localizeItem } from '../src/data/items'
import type { InterfaceLanguage, QuickItem } from '../src/types'

/** The item behind a rendered card (QuickItemView puts data-item-id on its fieldset). */
export function itemOf(id: string | null): QuickItem {
  const item = itemBank.find((i) => i.id === id)
  if (!item) throw new Error(`unknown item ${id}`)
  return item
}

/** Text a student types for a math key (what MathLive would produce, minus its own spacing). */
export function mathKey(item: QuickItem): string {
  if (item.type !== 'math' && item.type !== 'mathSteps') throw new Error('not math')
  const a = item.answer
  switch (a.kind) {
    case 'roots':
      return a.values.length === 0 ? '\\varnothing' : a.values.map((v) => `x=${v}`).join(';')
    case 'antiderivative':
      return `${a.value}+C`
    default:
      return a.value
  }
}

/** The option label for an option text; a "$…$" option is a rendered formula, found by its LaTeX. */
function optionLabel(card: Locator, text: string): Locator {
  const m = /^\$([^$]+)\$$/.exec(text)
  if (!m) {
    // Words mixed with formulas ("For odd $n$"): match the words, which differ between options.
    let label = card.locator('label')
    for (const w of text.split(/\$[^$]+\$/).map((s) => s.trim()).filter(Boolean)) label = label.filter({ hasText: w })
    return label.first()
  }
  const css = m[1]!.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
  return card.locator('label').filter({ has: card.page().locator(`[role="math"][aria-label="${css}"]`) }).first()
}

/**
 * Answers one card correctly, for the deterministic types a student can operate with clicks and
 * typing. Returns false for types the scenario leaves unanswered (match/order/cloze/hotspot).
 */
export async function answerCorrectly(card: Locator): Promise<boolean> {
  // The card is shown in its own language (the English translation when the UI is English).
  const lang = ((await card.getAttribute('lang')) ?? 'ru') as InterfaceLanguage
  const item = localizeItem(itemOf(await card.getAttribute('data-item-id')), lang)
  switch (item.type) {
    case 'mcq':
      await optionLabel(card, item.options[item.correct]!).locator('input').check()
      return true
    case 'multi':
      for (const i of item.correct) await optionLabel(card, item.options[i]!).locator('input').check()
      return true
    case 'short':
      await card.locator('input').first().fill(item.accepted[0]!)
      return true
    case 'math': {
      const field = card.locator('math-field')
      await field.waitFor()
      await field.evaluate((el, v) => {
        ;(el as HTMLElement & { value: string }).value = v
        el.dispatchEvent(new Event('input', { bubbles: true }))
      }, mathKey(item))
      return true
    }
    case 'mathSteps': {
      const field = card.locator('math-field').first()
      await field.waitFor()
      await field.evaluate((el, v) => {
        ;(el as HTMLElement & { value: string }).value = v
        el.dispatchEvent(new Event('input', { bubbles: true }))
      }, mathKey(item))
      return true
    }
    default:
      return false
  }
}
