import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

/**
 * End-to-end smoke tests (standards, section 8): a few key flows against the
 * production build. `npm run test:e2e` builds first; this config only serves
 * `dist/` with `vite preview`.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    // A fixed language, so the tests never depend on the machine's
    locale: 'en-US',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
})
