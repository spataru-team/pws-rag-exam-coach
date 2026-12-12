import { expect, test } from '@playwright/test'
import { onboard } from './helpers'
import { answerCorrectly } from './answers'

/**
 * Mini time study for the MoldSEF plan's targets (onboarding ≤ 2 min, topic check ≤ 5 min, module
 * grading ≤ 10 s after submit). Only the app's own time is measured — a scripted student answers
 * instantly — and the numbers are attached to the report as timings.json.
 */
test('timings: onboarding, check grading, math grading, module test grading', async ({ page }, info) => {
  const ms = (t0: number) => Date.now() - t0
  const timings: Record<string, number> = {}

  let t0 = Date.now()
  await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
  timings.onboardingMs = ms(t0)

  await page.goto('/check?topic=math10-m7-t5')
  const cards = page.locator('fieldset[data-item-id]')
  t0 = Date.now()
  await expect(page.locator('math-field').first()).toBeVisible()
  timings.mathInputReadyMs = ms(t0)
  for (let i = 0; i < (await cards.count()); i++) await answerCorrectly(cards.nth(i))
  t0 = Date.now()
  await page.getByRole('button', { name: 'Check', exact: true }).click()
  await expect(page.getByText(/^\d+ of \d+ \(100%\)$/)).toBeVisible()
  timings.mathCheckGradingMs = ms(t0)

  await page.goto('/settings')
  await page.goto('/')
  // Switch subject to history for the module test (header subject switcher).
  await page.locator('select').first().selectOption({ label: 'History' })
  await page.goto('/exam?paper=hist10-m1-mw')
  await page.getByRole('button', { name: 'Start mock exam' }).click()
  await page.locator('textarea').first().fill('A, B, C, D')
  t0 = Date.now()
  await page.getByRole('button', { name: 'Submit for grading' }).click()
  await expect(page.getByRole('heading', { name: /^Total score:/ })).toBeVisible({ timeout: 30_000 })
  timings.moduleTestGradingMs = ms(t0)

  await info.attach('timings.json', { body: JSON.stringify(timings, null, 2), contentType: 'application/json' })
  console.log(`[timings:${info.project.name}] ${JSON.stringify(timings)}`)
  expect(timings.onboardingMs).toBeLessThan(120_000)
  expect(timings.moduleTestGradingMs).toBeLessThan(10_000)
})
