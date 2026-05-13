const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  retries: process.env.CI ? 2 : 0,

  use: {
    baseURL: 'https://automationintesting.online',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  reporter: [
    ['html'],
    ['allure-playwright'],
  ],

  projects: [
    {
      name: 'Chromium',
      use: { browserName: 'chromium' },
    },
  ],
});