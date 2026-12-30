import { expect, test } from '@playwright/test'
import { allLessons } from '../src/data/lessons'
import { answerLatex } from '../src/learning/math/grade'
import { onboard } from './helpers'

/** Every interactive lesson can be walked from the first screen to the last one. */
for (const lesson of allLessons()) {
  test(`lesson ${lesson.topicId} is passed step by step`, async ({ page }) => {
    const math = (lesson.subjectId ?? 'math') === 'math'
    await onboard(page, math && lesson.topicId.startsWith('math9') ? { grade: 9, subject: 'Mathematics' } : math ? { grade: 10, profile: 'real', subject: 'Mathematics' } : { grade: 9, subject: 'Romanian language' })
    await page.goto(`/lesson?topic=${lesson.topicId}`)
    for (const [i, step] of lesson.steps.entries()) {
      const card = page.locator(`[data-lesson-step="${i + 1}"]`)
      await expect(card).toBeVisible()
      const forward = page.getByRole('button', { name: i === lesson.steps.length - 1 ? 'Check yourself' : 'Next' })
      await expect(forward).toBeDisabled()
      if (step.kind === 'choice') {
        await card.getByRole('radio').nth((step.correct + 1) % step.options.length).check()
        await expect(card.locator('.warning')).toBeVisible()
        await expect(forward).toBeDisabled()
        await card.getByRole('radio').nth(step.correct).check()
      } else if (step.kind === 'text') {
        await card.getByRole('textbox').fill('nu știu')
        await card.getByRole('button', { name: 'Check', exact: true }).click()
        await expect(card.locator('.warning')).toBeVisible()
        await card.getByRole('textbox').fill(step.accepted[0]!)
        await card.getByRole('button', { name: 'Check', exact: true }).click()
      } else if (step.kind === 'answer') {
        await page.waitForFunction(() => !!customElements.get('math-field'))
        const value = step.answer.kind === 'interval' ? step.answer.value : answerLatex(step.answer)
        await card.locator('math-field').evaluate((el, v) => {
          ;(el as HTMLElement & { value: string }).value = v
          el.dispatchEvent(new Event('input', { bubbles: true }))
        }, value)
        await card.getByRole('button', { name: 'Check', exact: true }).click()
      } else {
        await card.getByRole('slider').fill(String((step.kind === 'graph' ? step.graph : step.figure).target))
      }
      await expect(card.locator('p[role="status"]')).toContainText('✅')
      await expect(card.locator('.ML__error')).toHaveCount(0)
      await expect(forward).toBeEnabled()
      if (i < lesson.steps.length - 1) await forward.click()
    }
  })
}

test('a grade 9 student chooses one of the official papers', async ({ page }) => {
  await onboard(page, { grade: 9, subject: 'Romanian language' })
  await page.goto('/exam')
  const papers = page.getByRole('combobox', { name: 'Paper:' })
  await expect(papers.getByRole('option')).toHaveCount(5)
  await papers.selectOption('ro-es26-2')
  await page.getByRole('button', { name: 'Start mock exam' }).click()
  await expect(page.getByText('Aceste exemple sunt utile')).toBeVisible()
})

test('the 2026 history baccalaureate shows each set of sources once, above its tasks', async ({ page }) => {
  await onboard(page, { grade: 12, profile: 'umanist', subject: 'History' })
  await page.goto('/exam')
  await page.getByRole('button', { name: 'Start mock exam' }).click()
  await expect(page.locator('section.card textarea')).toHaveCount(14)
  await expect(page.locator('details > p')).toHaveCount(4)
})
