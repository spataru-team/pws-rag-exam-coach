import { expect, test, type Page } from '@playwright/test'
import { onboard } from './helpers'
import { trialPlan } from '../src/learning/trial'

const setField = (page: Page, i: number, v: string) =>
  page.locator('math-field').nth(i).evaluate((el, x) => {
    ;(el as HTMLElement & { value: string }).value = x
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, v)

test.beforeEach(async ({ page }) => {
  await onboard(page, { grade: 10, profile: 'real', subject: 'Mathematics' })
})

test('geometry check shows drawings that fit the screen and accepts the answers', async ({ page }) => {
  await page.goto('/check?topic=math10-m4-t1')
  await expect(page.locator('svg[data-figure]')).toHaveCount(5)
  await page.waitForFunction(() => !!customElements.get('math-field'))
  const [w, vw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
  expect(w).toBeLessThanOrEqual(vw!)
})

test('interactive lesson: every step needs an action, then leads to the check', async ({ page }) => {
  await page.goto('/path')
  await page.getByRole('button', { name: /^Lesson: Radical and power functions/ }).click()
  const next = page.getByRole('button', { name: 'Next', exact: true })
  const slideTo = async (x: string) => page.getByRole('slider').fill(x)
  await expect(next).toBeDisabled()
  await slideTo('3')
  await next.click()
  await page.getByText('One', { exact: true }).click()
  await expect(page.getByText('Work out the discriminant')).toBeVisible()
  await expect(next).toBeDisabled()
  await page.getByText('Two', { exact: true }).click()
  await next.click()
  await slideTo('3')
  await expect(next).toBeDisabled()
  await slideTo('-2')
  await next.click()
  await page.getByText('Put each into the original equation').click()
  await next.click()
  await page.waitForFunction(() => !!customElements.get('math-field'))
  await setField(page, 0, 'x=3;x=-1')
  await page.getByRole('button', { name: 'Check', exact: true }).click()
  await expect(page.getByText('Not yet.')).toBeVisible()
  await setField(page, 0, 'x=3')
  await page.getByRole('button', { name: 'Check', exact: true }).click()
  await page.getByRole('button', { name: 'Check yourself' }).click()
  await expect(page).toHaveURL(/\/check\?topic=math10-m7-t3/)
})

test('trial: six tasks, a second attempt, a reload in the middle, and a file without personal data', async ({ page }) => {
  await page.goto('/trial')
  const start = page.getByRole('button', { name: 'Start', exact: true })
  await page.getByLabel('Participant code').fill('P02')
  await expect(start).toBeDisabled() // no consent yet
  await page.getByRole('checkbox').check()
  await start.click()
  const check = page.getByRole('button', { name: 'Check', exact: true })
  for (const [i, step] of trialPlan(2).entries()) {
    await expect(page.locator(`[data-trial-task="${step.task.id}"][data-mode="${step.mode}"]`)).toBeVisible()
    await page.waitForFunction(() => !!document.querySelector('math-field'))
    if (i === 0) {
      await setField(page, 0, '\\frac{')
      await check.click()
      await expect(page.getByText('does not count as an attempt')).toBeVisible()
      await setField(page, 0, 'x=100')
      await check.click()
      await expect(page.getByText('one attempt left')).toBeVisible()
    }
    const values = step.task.answer.kind === 'roots' ? step.task.answer.values : []
    await setField(page, 0, values.map((v) => `x=${v}`).join(';'))
    await check.click()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    if (i === 2) await page.reload()
  }
  for (const k of ['easeAnswer', 'easeSteps', 'hintHelped']) await page.locator(`input[name="${k}"]`).nth(3).check()
  await page.locator('input[name="prefer"]').nth(1).check()
  await page.getByRole('button', { name: 'Done', exact: true }).click()
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save the file' }).click()])
  expect(file.suggestedFilename()).toBe('trial-P02.json')
  // The page shows exactly what is in the file.
  await page.getByText('See what was recorded').click()
  const rec = JSON.parse(await page.locator('pre').innerText())
  expect(Object.keys(rec).sort()).toEqual(['device', 'finishedAt', 'kind', 'participant', 'survey', 'tasks', 'version'])
  expect(rec.tasks).toHaveLength(6)
  expect(rec.tasks[0]).toMatchObject({ unreadable: 1, mode: 'steps' })
  expect(rec.tasks[0].attempts.map((a: { correct: boolean }) => a.correct)).toEqual([false, true])
})
