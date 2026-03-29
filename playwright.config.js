// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 60*1000,
  expect :{
    timeout: 10000
  },

  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on', //on,off,only-on-failure
    trace: 'on', //retain-on-failure,off,on
    viewport: {width:1443, height: 867  }
  },

});

module.exports = config
