// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  //retries: 1, //Retry one time if it fails
  workers: 5,
  timeout: 60 * 1000,
  expect: {
    timeout: 10000
  },

  reporter: 'html',
  projects: [
    {
      name: "chrome",
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'on',
        trace: 'on',
        viewport: { width: 1443, height: 867 }, //Used for mobile devices
        ///...devices['Galaxy A55'],
        ignoreHttpErrors: true, // which websites are ssl certificate it shows error so this handles that error,
        permission: ['geolocation'], //when application asks for allow location then permission is given through this.
        video: 'retain-on-failure'//on,off,retain-on-failure,on-first-retry
      }
    },
    {
      name: "safari",
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'on',
        trace: 'on',
        ...devices['iPhone 11']
      }
    }
  ]

});

module.exports = config

//projects is used to run in multiple browsers with different usage
//This is used to run all projects : npx playwright test tests/E2EPage.spec.js --config playwright.config1.js 
//This is used to run specific project: npx playwright test tests/E2EPage.spec.js --config playwright.config1.js --project=safari

//Allure Report
//npx playwright test tests --grep "@Web" --reporter=line,allure-playwright
//allure generate ./allure-results --clean 
//allure open