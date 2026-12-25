import { expect, test } from '@playwright/test'
import { onboard } from './helpers'
import { answerCorrectly } from './answers'

/**
 * Scenario 1 of the MoldSEF plan: a grade-10 humanities student sets up in three steps, opens
 * "My path", takes the topic check of the first lesson and gets an instant, per-item result.
 */
test('grade 10 humanities: onboarding → my path → topic check → instant result', async ({ page }) => {
  const started = Date.now()
  await onboard(page, { grade: 10, profile: 'umanist', subject: 'History' })
  const onboardingMs = Date.now() - started

  await page.goto('/path')
  await expect(page.getByRole('heading', { name: 'My path' })).toBeVisible()
  await expect(page.getByText('Grade 10 · Humanities')).toBeVisible()
  // Ten modules of the grade-10 history curriculum, each with a module check and a module test.
  await expect(page.getByRole('button', { name: /^Module check:/ })).toHaveCount(10)
  await expect(page.getByRole('button', { name: /^Module test:/ })).toHaveCount(10)

  await page.getByRole('button', { name: /^Check:/ }).first().click()
  await expect(page.getByRole('heading', { name: /^Topic check:/ })).toBeVisible()
  const cards = page.locator('fieldset[data-item-id]')
  const n = await cards.count()
  expect(n).toBeGreaterThanOrEqual(4)
  expect(n).toBeLessThanOrEqual(6)

  const answered: number[] = []
  for (let i = 0; i < n; i++) if (await answerCorrectly(cards.nth(i))) answered.push(i)
  await page.getByRole('button', { name: 'Check', exact: true }).click()

  await expect(page.getByText(/^\d+ of \d+ \(\d+%\)$/)).toBeVisible()
  for (const i of answered) await expect(cards.nth(i)).toContainText('✅ correct')
  await expect(page.getByRole('button', { name: 'Back to my path' })).toBeVisible()

  // Plan target: onboarding under 2 minutes (here it is driven by a script, so far less).
  expect(onboardingMs).toBeLessThan(120_000)
})

test('module check draws items from every topic of the module', async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'umanist', subject: 'History' })
  await page.goto('/path')
  await page.getByRole('button', { name: /^Module check:/ }).first().click()
  await expect(page.getByRole('heading', { name: /^Module check:/ })).toBeVisible()
  const ids = await page.locator('fieldset[data-item-id]').evaluateAll((els) => els.map((e) => e.getAttribute('data-item-id')!))
  // Items are named <module>-t<topic>-<n>; the first module of history 10 has 4 lessons + map items.
  const topics = new Set(ids.map((id) => /-t(\d+)-/.exec(id)?.[1]))
  expect(topics.size).toBeGreaterThanOrEqual(3)
  expect(ids.length).toBeLessThanOrEqual(15)
})
