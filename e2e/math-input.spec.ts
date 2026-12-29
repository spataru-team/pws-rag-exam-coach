import { expect, test, type Page } from '@playwright/test'
import { onboard } from './helpers'

/** Real key presses (not values set from code): what a student types is read as intended. */
async function typeInto(page: Page, index: number, text: string): Promise<void> {
  const field = page.locator('[data-try] math-field').nth(index)
  await field.click()
  await expect(field).toBeFocused()
  await page.waitForTimeout(300) // MathLive takes the keyboard over shortly after the focus
  for (const part of text.split(/(→)/)) {
    if (part === '→') await page.keyboard.press('ArrowRight')
    else await page.keyboard.type(part, { delay: 15 })
  }
}

/** Presses keys of the on-screen formula keyboard by the LaTeX they insert. */
async function tapKeys(page: Page, index: number, labels: string[]): Promise<void> {
  await page.locator('[data-try] math-field').nth(index).tap()
  await expect.poll(() => page.evaluate(() => window.mathVirtualKeyboard.visible)).toBe(true)
  await page.waitForTimeout(400) // slide-in animation
  for (const label of labels) {
    await page.locator('.MLK__layer.is-visible .MLK__keycap').filter({ hasText: label }).first().tap()
  }
}

test.beforeEach(async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
  await page.goto('/math-help')
  await page.waitForFunction(() => document.querySelectorAll('[data-try] math-field').length === 6)
})

test('formulas typed on a physical keyboard are read as shown in the instructions', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'physical keyboard')
  const typed = ['3/4', '2sqrt5', 'x^3→-1', 'log_2 7', 'х1=-1;х2=4', '[2;+oo)']
  for (const [i, text] of typed.entries()) {
    await typeInto(page, i, text)
    await expect(page.locator(`[data-try="${i}"]`), text).toContainText('Done')
  }
  await expect(page.getByText('Typed: 6 of 6')).toBeVisible()
})

test('roots can be entered with the on-screen keyboard', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'touch keyboard')
  await tapKeys(page, 4, ['x', '=', '−', '1', ';', 'x', '=', '4'])
  await expect(page.locator('[data-try="4"]')).toContainText('Done')
})

test('in a check, the on-screen keyboard never covers the field being typed in', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'touch keyboard')
  await page.goto('/check?topic=math10-m7-t2')
  const fields = page.locator('math-field')
  await expect(fields.first()).toBeVisible()
  const n = await fields.count()
  for (let i = 0; i < n; i++) {
    // Start each time with the keyboard closed and the field at the very bottom of the screen.
    await page.evaluate(() => window.mathVirtualKeyboard.hide())
    await fields.nth(i).evaluate((el) => {
      ;(document.activeElement as HTMLElement | null)?.blur()
      el.scrollIntoView({ block: 'end' })
    })
    await fields.nth(i).tap()
    await expect
      .poll(() => fields.nth(i).evaluate((el) => {
        const k = window.mathVirtualKeyboard
        return k.visible && k.boundingRect.height > 100 && el.getBoundingClientRect().bottom <= innerHeight - k.boundingRect.height
      }), { message: `field ${i + 1} of ${n}` })
      .toBe(true)
  }
})
