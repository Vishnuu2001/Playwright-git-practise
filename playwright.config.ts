import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({

  // Test Folder
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: false,

  // Prevent accidental test.only() in CI
  forbidOnly: isCI,

  // Retry failed tests only in CI
  retries: isCI ? 2 : 0,

  // Number of workers
  workers: isCI ? 1 : 2,

  // Reports
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright']
  ],

  // Global Settings
  use: {

    // Launch browser in headed mode
    headless: false,

    // Ignore HTTPS certificate errors
    ignoreHTTPSErrors: true,

    // Browser viewport
    viewport: {
      width: 1920,
      height: 1080
    },

    // Action timeout
    actionTimeout: 30000,

    // Navigation timeout
    navigationTimeout: 30000,

    // Capture screenshot on failure
    screenshot: 'only-on-failure',

    // Record video only for failed tests
    video: 'retain-on-failure',

    // Capture trace on first retry
    trace: 'on-first-retry',

    // Uncomment when your AUT has a fixed URL
    // baseURL: 'https://yourapplication.com'
  },

  // Browser Projects
  projects: [

    {
      name: 'Chromium',

      use: {
        ...devices['Desktop Chrome'],
        headless: false
      },
    }/*,

    {
      name: 'firefox',

      use: {
        ...devices['Desktop Firefox'],
        headless: true
      }
    },

    {
      name: 'webkit',

      use: {
        ...devices['Desktop Safari'],
        headless: true
      }
    }*/

  ],

  // Run local application before tests
  /*
  webServer: {
      command: 'npm run start',
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
  }
  */

});