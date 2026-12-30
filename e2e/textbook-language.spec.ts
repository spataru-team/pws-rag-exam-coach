import { expect, test } from '@playwright/test'
import { onboard } from './helpers'

test.use({ serviceWorkers: 'block' }) // the packs below are stand-ins; a worker would fetch the real ones

test('the tutor’s textbook follows the interface language', async ({ page }) => {
  const entry = { subjectId: 'math', grade: 9, chunkCount: 0, bytes: 1, embeddingModel: 'bge-m3', embeddingDim: 4, version: 'v1' }
  const loaded: string[] = []
  await page.route('**/packs/*', async (route) => {
    const file = route.request().url().split('/packs/')[1]!
    if (file === 'index.json') {
      await route.fulfill({ json: { schemaVersion: 2, generatedAt: '', packs: [{ ...entry, file: 'math-9.pack.json' }], localized: [{ ...entry, file: 'math-9.ro.pack.json', language: 'ro' }] } })
      return
    }
    loaded.push(file)
    await route.fulfill({ json: { schemaVersion: 2, subjectId: 'math', embeddingModel: 'bge-m3', embeddingDim: 4, generatedAt: '', chunks: [] } })
  })
  await onboard(page, { lang: 'ro', grade: 9, subject: 'Matematică' })
  expect(loaded).toEqual(['math-9.ro.pack.json?v=v1'])
  await page.locator('#lang-select').selectOption('ru')
  await expect.poll(() => loaded).toEqual(['math-9.ro.pack.json?v=v1', 'math-9.pack.json?v=v1'])
  await page.reload()
  await expect(page.getByRole('navigation')).toBeVisible()
  await page.waitForTimeout(500)
  expect(loaded).toHaveLength(2) // up to date: nothing is downloaded again
})
