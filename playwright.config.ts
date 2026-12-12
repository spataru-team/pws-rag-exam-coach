import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end tests (e2e/). They run against the production build served by `vite preview`, offline
 * (no packs, mock AI), the way a judge would run the public repository:
 *   npm run e2e            — builds, serves on :4318 and runs all scenarios
 *   npx playwright install chromium   — once, to get the browser
 */
const PORT = 4318

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'en-US',
    trace: 'retain-on-failure',
    // The service worker would serve a stale build between runs; e2e tests the page itself.
    serviceWorkers: 'block',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
})
