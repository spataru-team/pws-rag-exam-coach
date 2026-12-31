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

test('the Romanian interface shows grade 9 mathematics exercises in Romanian', async ({ page }) => {
  await onboard(page, { lang: 'ro', grade: 9, subject: 'Matematică' })
  for (const topic of ['math9-m6-t1', 'math9-m8-t2']) {
    await page.goto(`/check?topic=${topic}`)
    await expect(page.getByRole('main')).toContainText(/Se aruncă|Aflați|O monedă/)
    await expect(page.getByRole('main')).not.toContainText(/[а-яё]{3,}/i)
  }
})

test('the Romanian interface shows mathematics exercises of grades 10–12 in Romanian', async ({ page }) => {
  await onboard(page, { lang: 'ro', grade: 12, profile: 'real', subject: 'Matematică' })
  for (const topic of ['math10-m4-t2', 'math10-m7-t3', 'math11-m4-t2', 'math12-m1-t1']) {
    await page.goto(`/check?topic=${topic}`)
    await expect(page.getByRole('main')).toContainText(/Aflați|Rezolvați/)
    await expect(page.getByRole('main')).not.toContainText(/[а-яё]{3,}/i)
  }
})

test('the Romanian interface shows history exercises and map names in Romanian', async ({ page }) => {
  await onboard(page, { lang: 'ro', grade: 10, profile: 'umanist', subject: 'Istorie' })
  const main = page.getByRole('main')
  for (const topic of ['hist10-m1-t1', 'hist10-m4-t2', 'hist11-m2-t3', 'hist12-m8-t4']) {
    await page.goto(`/check?topic=${topic}`)
    await expect(main.getByRole('radio').or(main.getByRole('checkbox')).or(main.getByRole('textbox')).or(main.getByRole('combobox')).first()).toBeVisible()
    await expect(main).not.toContainText(/[а-яё]{3,}/i)
  }
})
