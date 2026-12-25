import { expect, test } from '@playwright/test'
import { cyrillicUiText, onboard } from './helpers'

/**
 * Module test (history grade 10, section I): answers survive a page reload (autosave), the paper is
 * graded on submit and the result screen is in the interface language.
 */
test('module test: autosave across reload, then submit and see the score', async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'umanist', subject: 'History' })
  await page.goto('/path')
  await page.getByRole('button', { name: /^Module test:/ }).first().click()

  await expect(page.getByText(/^Module test, grade 10 — section I:/)).toBeVisible()
  await page.getByRole('button', { name: 'Start mock exam' }).click()
  const answers = page.locator('textarea')
  await expect(answers.first()).toBeVisible()
  await answers.first().fill('A, B, C, D')

  await page.reload()
  // The draft is restored and the exam continues where it was.
  await expect(page.locator('textarea').first()).toHaveValue('A, B, C, D')

  await page.getByRole('button', { name: 'Submit for grading' }).click()
  await expect(page.getByRole('heading', { name: /^Total score: \d+ \/ 30$/ })).toBeVisible({ timeout: 30_000 })
  // Scores and grading labels are English; the paper's own text stays Russian.
  expect(await cyrillicUiText(page)).toEqual([])
})
