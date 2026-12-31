import { expect, test } from '@playwright/test'
import { onboard } from './helpers'

test.use({ serviceWorkers: 'block' }) // the pack and the model below are stand-ins

test('formulas of a tutor reply are drawn, not shown as code', async ({ page }) => {
  const base = { subjectId: 'math', embeddingModel: 'bge-m3', embeddingDim: 4 }
  const chunk = { id: 'm-1', subjectId: 'math', topicId: 'math9-m3-t3', language: 'ro', text: 'Vârful parabolei', source: 'Manual', gradeLevel: 9, embedding: [1, 0, 0, 0] }
  const reply = 'Abscisa este \\(x_0=-\\frac{b}{2a}\\).\n\\[\nx_0=\\frac{6}{2}=3\n\\]\n**Corect:** \\(V(3;-4)\\) \\(\\href{javascript:alert(1)}{x}\\) [#m-1]'
  await page.route('**/packs/*', (r) =>
    r.fulfill({ json: r.request().url().includes('index.json') ? { schemaVersion: 2, generatedAt: '', packs: [{ ...base, grade: 9, file: 'math-9.pack.json', chunkCount: 1, bytes: 1 }] } : { ...base, schemaVersion: 2, generatedAt: '', chunks: [chunk] } }))
  await page.route('**/api/v1/health', (r) => r.fulfill({ json: { available: true, configured: true } })) // else the built-in mock tutor answers
  await page.route('**/embeddings', (r) => r.fulfill({ json: { data: [{ index: 0, embedding: [1, 0, 0, 0] }], model: 'bge-m3' } }))
  await page.route('**/chat/completions', (r) => r.fulfill({ json: { model: 'm', choices: [{ index: 0, message: { role: 'assistant', content: reply }, finish_reason: 'stop' }] } }))
  await onboard(page, { lang: 'ro', grade: 9, subject: 'Matematică' })
  await page.goto('/practice?topic=math9-m3-t3')
  await page.getByRole('main').getByRole('textbox').first().fill('x = −b/(2a)')
  await page.getByRole('button', { name: 'Verifică răspunsul' }).click()
  const text = page.locator('[data-tutor-text]')
  await expect(text.getByRole('math')).toHaveCount(3)
  await expect(text.locator('code')).toHaveCount(1) // the unsafe one stays as code
  await expect(text).not.toContainText('\\(')
  await expect(text).not.toContainText('\\[')
  await expect(page.getByRole('button', { name: 'parțial', exact: true })).toBeVisible()
})
