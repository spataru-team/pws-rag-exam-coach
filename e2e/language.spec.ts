import { expect, test } from '@playwright/test'
import { onboard } from './helpers'

test('the interface language can be switched at any time and is remembered', async ({ page }) => {
  await onboard(page, { lang: 'ru', grade: 11, profile: 'umanist', subject: 'История' })
  const nav = page.getByRole('navigation')
  await expect(nav.getByRole('link', { name: 'Мой путь' })).toBeVisible()

  await page.locator('#lang-select').selectOption('en')
  await expect(nav.getByRole('link', { name: 'My path' })).toBeVisible()

  await page.reload()
  await expect(nav.getByRole('link', { name: 'My path' })).toBeVisible()
  await page.goto('/path')
  await expect(page.getByText('Grade 11 · Humanities')).toBeVisible()
})

test('Romanian interface: onboarding and path', async ({ page }) => {
  await onboard(page, { lang: 'ro', grade: 10, profile: 'umanist', subject: 'Istorie' })
  await page.goto('/path')
  await expect(page.locator('h1')).not.toHaveText(/[Ѐ-ӿ]/)
})
