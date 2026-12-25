import { expect, test } from '@playwright/test'
import { onboard, openCheckWith, setMath } from './helpers'
import { answerCorrectly, itemOf } from './answers'

/**
 * Math prototype: formula input with MathLive, deterministic checking in the browser, and the
 * diagnosis of the first faulty line of a worked solution.
 */
test.describe('math checks', () => {
  test.beforeEach(async ({ page }) => {
    await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
  })

  test('correct answers typed as formulas are all accepted', async ({ page }) => {
    await page.goto('/check?topic=math10-m7-t2')
    const cards = page.locator('fieldset[data-item-id]')
    await expect(cards.first()).toBeVisible()
    await expect(page.locator('math-field').first()).toBeVisible() // MathLive loaded, not the fallback
    const n = await cards.count()
    for (let i = 0; i < n; i++) expect(await answerCorrectly(cards.nth(i))).toBe(true)
    await page.getByRole('button', { name: 'Check', exact: true }).click()
    await expect(page.getByText(`${n} of ${n} (100%)`)).toBeVisible()
  })

  test('a kept extraneous root is traced to the line where it appeared', async ({ page }) => {
    await openCheckWith(page, 'math10-m7-t3', 'm10m7-t3-3')
    const card = page.locator('fieldset[data-item-id="m10m7-t3-3"]')
    await expect(card).toBeVisible() // √(x+6) = x, the only worked-solution item of the lesson
    // MathLive loads lazily: on a slow network a value set before the element is defined is lost.
    await page.waitForFunction(() => !!customElements.get('math-field'))
    const lines = ['x+6=x^2', 'x^2-x-6=0', 'x=3;x=-2']
    const index = async () => (await page.locator('math-field').evaluateAll((els, c) => els.findIndex((e) => e.closest('fieldset') === document.querySelector(c)), '[data-item-id="m10m7-t3-3"]'))
    for (const [k, line] of lines.entries()) {
      if (k > 0) await card.getByRole('button', { name: '+ line' }).click()
      await setMath(page, (await index()) + k, line)
    }
    await page.getByRole('button', { name: 'Check', exact: true }).click()
    await expect(card).toContainText('Line 1: an extraneous root -2 appeared and stayed in the answer')
    expect(itemOf('m10m7-t3-3').type).toBe('mathSteps')
  })

  test('an unsimplified value earns half and is told to simplify', async ({ page }) => {
    await openCheckWith(page, 'math10-m3-t1', 'm10m3-t1-3')
    const card = page.locator('fieldset[data-item-id="m10m3-t1-3"]') // √50 − √8 = 3√2
    const field = card.locator('math-field')
    await field.evaluate((el) => {
      ;(el as HTMLElement & { value: string }).value = '\\sqrt{18}'
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await page.getByRole('button', { name: 'Check', exact: true }).click()
    await expect(card).toContainText('partly correct')
    await expect(card).toContainText('not in final form')
  })
})
