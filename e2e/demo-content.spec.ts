import { expect, test, type Page } from '@playwright/test'
import { onboard } from './helpers'
import { answerCorrectly } from './answers'

/**
 * The demo modules shown to the jury are translated: in the English interface their checks show
 * no Russian at all — interface, questions, options, maps and the graded result.
 */
async function russianOnPage(page: Page): Promise<string[]> {
  const text = await page.locator('main, body').first().innerText()
  return [...new Set(text.split('\n').filter((l) => /[Ѐ-ӿ]/.test(l)).map((l) => l.trim().slice(0, 100)))]
}

async function checkModuleInEnglish(page: Page, moduleId: string) {
  // Several draws: a module check samples about two items per topic.
  for (let draw = 0; draw < 3; draw++) {
    await page.goto(`/check?module=${moduleId}`)
    const cards = page.locator('fieldset[data-item-id]')
    await cards.first().waitFor()
    await expect(cards.first()).toHaveAttribute('lang', 'en')
    expect(await russianOnPage(page), `${moduleId}, before answering`).toEqual([])
    const n = await cards.count()
    let answered = 0
    for (let i = 0; i < n; i++) if (await answerCorrectly(cards.nth(i))) answered++
    expect(answered).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Check', exact: true }).click()
    await expect(page.getByText(/^\d+ of \d+ \(\d+%\)$/)).toBeVisible()
    expect(await russianOnPage(page), `${moduleId}, result`).toEqual([])
  }
}

test('history grade 10, module 1 (with maps) is entirely in English', async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'umanist', subject: 'History' })
  await checkModuleInEnglish(page, 'hist10-m1')
})

test('math grade 10, modules 3 and 7, are entirely in English', async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
  await checkModuleInEnglish(page, 'math10-m3')
  await checkModuleInEnglish(page, 'math10-m7')
})

test('math grade 12, module 1, is entirely in English', async ({ page }) => {
  await onboard(page, { grade: 12, profile: 'real', subject: 'Mathematics' })
  await checkModuleInEnglish(page, 'math12-m1')
})
