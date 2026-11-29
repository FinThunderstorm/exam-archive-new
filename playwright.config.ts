import type { PlaywrightTestConfig } from '@playwright/test'
import { devices } from '@playwright/test'

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 9010

/**
 * See https://playwright.dev/docs/test-configuration.
 */
const config: PlaywrightTestConfig = {
  testDir: './src/tests',
  snapshotPathTemplate:
    '{testDir}/{testFileDir}/{testFileName}-snapshots/{arg}{-projectName}{ext}',
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
    /**
     * Maximum time expect() should wait for the condition to be met.
     * For example in `await expect(locator).toHaveText();`
     */
    timeout: 5000
  },
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: process.env.CI
    ? 'github'
    : [['html', { outputFolder: 'test-results/test-report' }]],
  shard: {
    current: process.env.PLAYWRIGHT_SHARD
      ? parseInt(process.env.PLAYWRIGHT_SHARD as string, 10)
      : 1,
    total: process.env.PLAYWRIGHT_TOTAL_SHARDS
      ? parseInt(process.env.PLAYWRIGHT_TOTAL_SHARDS as string, 10)
      : 1
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Maximum time each action such as `click()` can take. Defaults to 0 (no limit). */
    actionTimeout: 0,
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: `http://127.0.0.1:${PORT}`,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
    testIdAttribute: 'data-test-id'
  },
  /* Configure projects for major browsers */
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'Desktop Chromium',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome']
      }
    },

    {
      name: 'Desktop Firefox',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Firefox']
      }
    },
    {
      name: 'Mobile Chrome',
      dependencies: ['setup'],
      use: {
        ...devices['Pixel 5']
      }
    }
  ],
  /* Folder for test artifacts such as screenshots, videos, traces, etc. */
  outputDir: 'test-results/playwright',
  /* Run your local dev server before starting the tests */
  webServer: {
    reuseExistingServer: false,
    command: `PORT=${PORT} ./scripts/start-test-server.sh`,
    port: PORT,
    timeout: 120 * 1000
  }
}

export default config
