import { defineConfig, devices } from '@playwright/test'

/**
 * Browser smoke tests (tests/*.spec.ts) against the real prerendered build.
 * The web server builds the site with a stand-in form endpoint, so the enquiry
 * form can be submitted; the tests intercept that POST and nothing is sent.
 *
 *   npm run test:e2e
 *
 * CI installs its own Chromium (`npx playwright install --with-deps chromium`).
 * Locally, CHROMIUM may point at a browser you already have, to skip the download.
 */
const PORT = 4174

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    launchOptions: process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {},
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/`,
    // Never reuse a server: one built without the stand-in endpoint would fail the form tests.
    reuseExistingServer: false,
    timeout: 300_000,
    env: {
      VITE_SITE_URL: 'https://smartpanda.sg',
      VITE_FORM_ENDPOINT: '/test-enquiry',
    },
  },
})
