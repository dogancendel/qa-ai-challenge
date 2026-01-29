import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  timeout: 30 * 1000,
  retries: 1,

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'api',
      testDir: './api-tests',
      use: {
        baseURL: process.env.API_BASE_URL,
      },
    },
    {
      name: 'ui',
      testDir: './ui-tests',
      use: {
        baseURL: process.env.UI_BASE_URL,
      },
    },
  ],
});
