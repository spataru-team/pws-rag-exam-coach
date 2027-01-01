import { expect, test } from '@playwright/test'
import { onboard } from './helpers'

/** A repeated mathematics check must ask for a solution, not for a memory of the last answers. */
const NOTICE = { ru: /Задания с новыми числами: 4 из 5/, ro: /Itemi cu numere noi: 4 din 5/ }
const UI = {
  ru: { subject: 'Математика', send: 'Проверить', again: 'Пройти ещё раз' },
  ro: { subject: 'Matematică', send: 'Verifică', again: 'Încearcă din nou' },
}

for (const lang of ['ru', 'ro'] as const) {
  test(`repeated topic check has new numbers (${lang})`, async ({ page }) => {
    await onboard(page, { lang, grade: 9, subject: UI[lang].subject })
    await page.goto('/check?topic=math9-m4-t1')
    const cards = page.locator('fieldset[data-item-id]')
    await expect(cards).toHaveCount(5)
    await expect(page.getByText(NOTICE[lang])).toHaveCount(0)
    // Over a slow network the plain formula text shows first; compare only typeset tasks.
    const typeset = () => expect(cards.locator('legend').filter({ has: page.locator('[role="math"]') })).toHaveCount(5)
    await typeset()
    const html = async () => Object.fromEntries(await cards.evaluateAll((els) => els.map((e) => [e.getAttribute('data-item-id')!, e.querySelector('legend')!.innerHTML.replace(/^\d+\. /, '')])))
    const before = await html()
    await page.getByRole('button', { name: UI[lang].send, exact: true }).click()
    await page.getByRole('button', { name: UI[lang].again, exact: true }).click()
    await expect(page.getByText(NOTICE[lang])).toBeVisible()
    await typeset()
    const after = await html()
    expect(Object.keys(before).filter((id) => before[id] === after[id])).toHaveLength(1)
    // A new visit remembers too.
    await page.reload()
    await expect(page.getByText(NOTICE[lang])).toBeVisible()
    await page.screenshot({ path: `test-results/new-numbers-${lang}.png` })
  })
}

test('a repeated geometry check redraws the figures', async ({ page }) => {
  await onboard(page, { lang: 'ro', grade: 10, profile: 'real', subject: UI.ro.subject })
  await page.goto('/check?topic=math10-m4-t6')
  const drawings = page.locator('svg[data-figure]')
  await expect(drawings).toHaveCount(5)
  const first = await drawings.evaluateAll((els) => els.map((e) => e.outerHTML))
  // Two rounds: the topic has seven tasks, so the second one still brings unseen tasks.
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: UI.ro.send, exact: true }).click()
    await page.getByRole('button', { name: UI.ro.again, exact: true }).click()
  }
  await expect(page.getByText(/Itemi cu numere noi: 5 din 5/)).toBeVisible()
  await expect(drawings).toHaveCount(5)
  const last = await drawings.evaluateAll((els) => els.map((e) => e.outerHTML))
  expect(last.filter((svg) => first.includes(svg))).toEqual([])
  await page.screenshot({ path: 'test-results/new-drawings-ro.png', fullPage: true })
})
