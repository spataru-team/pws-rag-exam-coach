import { expect, test } from '@playwright/test'
import { cyrillicUiText, onboard } from './helpers'

/**
 * The jury sees the app in English. Every screen's interface text must be English; learning content
 * (items, textbook excerpts) stays in the textbook's language and is excluded by cyrillicUiText.
 */
const SCREENS = ['/', '/path', '/diagnostic', '/practice', '/exam', '/rescue', '/review', '/stats', '/export', '/settings', '/model-lab']

test.describe('English interface', () => {
  test('grade 10 humanities, history: no Russian interface text on any screen', async ({ page }) => {
    await onboard(page, { grade: 10, profile: 'umanist', subject: 'History' })
    const found: Record<string, string[]> = {}
    for (const path of SCREENS) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const ru = await cyrillicUiText(page)
      if (ru.length) found[path] = ru
    }
    expect(found).toEqual({})
  })

  test('grade 12 real, math: no Russian interface text on any screen', async ({ page }) => {
    await onboard(page, { grade: 12, profile: 'real', subject: 'Mathematics' })
    const found: Record<string, string[]> = {}
    for (const path of SCREENS) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const ru = await cyrillicUiText(page)
      if (ru.length) found[path] = ru
    }
    expect(found).toEqual({})
  })
})
