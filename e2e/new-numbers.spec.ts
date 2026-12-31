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
    const html = async () => Object.fromEntries(await cards.evaluateAll((els) => els.map((e) => [e.getAttribute('data-item-id')!, e.querySelector('legend')!.innerHTML.replace(/^\d+\. /, '')])))
    const before = await html()
    await page.getByRole('button', { name: UI[lang].send, exact: true }).click()
    await page.getByRole('button', { name: UI[lang].again, exact: true }).click()
    await expect(page.getByText(NOTICE[lang])).toBeVisible()
    const after = await html()
    expect(Object.keys(before).filter((id) => before[id] === after[id])).toHaveLength(1)
    // A new visit remembers too.
    await page.reload()
    await expect(page.getByText(NOTICE[lang])).toBeVisible()
    await page.screenshot({ path: `test-results/new-numbers-${lang}.png` })
  })
}
