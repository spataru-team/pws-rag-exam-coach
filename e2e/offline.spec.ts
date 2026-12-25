import { expect, test } from '@playwright/test'
import { onboard } from './helpers'

/**
 * The app must open with no network after a SINGLE online visit. Everything else in e2e blocks the
 * service worker, so only this file would notice the app's own code missing from its cache.
 */
test.use({ serviceWorkers: 'allow' })

test('after one online visit the app opens offline and grades a check, math included', async ({ page, context }) => {
  await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
  // `ready` resolves once the worker is active, i.e. after its install step has filled the cache.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })

  await context.setOffline(true)
  await page.goto('/path')
  await expect(page.getByRole('heading', { name: 'My path' })).toBeVisible()

  // The math input and the LaTeX reader are lazy chunks this browser has never requested.
  await page.goto('/check?topic=math10-m7-t5')
  await expect(page.locator('math-field').first()).toBeVisible()
  await page.getByRole('button', { name: 'Check', exact: true }).click()
  await expect(page.getByText(/^\d+ of \d+ \(\d+%\)$/)).toBeVisible()
})
