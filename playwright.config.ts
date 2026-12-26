import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  forbidOnly: true,
  // The clock of the story runs slower than real time while the tests keep every core busy.
  timeout: 90_000,
  expect: { timeout: 10_000 },
  use: { baseURL: 'http://localhost:4321' },
  webServer: { command: 'npm run build && npx astro preview --ignore-lock', url: 'http://localhost:4321', reuseExistingServer: false },
  projects: [
    {
      name: 'chromium',
      // Without the graphics chip one picture of the scene takes half a second.
      use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--enable-gpu'] } },
      testMatch: ['site.spec.ts', 'story.spec.ts'],
    },
    {
      name: 'firefox',
      // On macOS 27 this Firefox quits at the start with the real home folder, so it gets another one.
      use: { ...devices['Desktop Firefox'], launchOptions: { env: { CFFIXED_USER_HOME: '/tmp' } } },
      testMatch: ['site.spec.ts', 'story.spec.ts'],
    },
    { name: 'webkit', use: devices['Desktop Safari'], testMatch: ['site.spec.ts', 'story.spec.ts'] },
    { name: 'timeline', testMatch: 'timeline.spec.ts' },
    // Needs the internet, so it runs by itself: npm run test:links
    { name: 'links', testMatch: 'links.spec.ts' },
  ],
});
