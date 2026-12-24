import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  forbidOnly: true,
  use: { baseURL: 'http://localhost:4321' },
  webServer: { command: 'npm run build && npx astro preview --ignore-lock', url: 'http://localhost:4321', reuseExistingServer: false },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'], testMatch: 'site.spec.ts' },
    {
      name: 'firefox',
      // On macOS 27 this Firefox quits at the start with the real home folder, so it gets another one.
      use: { ...devices['Desktop Firefox'], launchOptions: { env: { CFFIXED_USER_HOME: '/tmp' } } },
      testMatch: 'site.spec.ts',
    },
    { name: 'webkit', use: devices['Desktop Safari'], testMatch: 'site.spec.ts' },
    // Needs the internet, so it runs by itself: npm run test:links
    { name: 'links', testMatch: 'links.spec.ts' },
  ],
});
