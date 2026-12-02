import { defineConfig } from '@playwright/test'

// Runs against the built site (`npm run build` first), served by `vite preview`.
// BASE_URL=https://nibble-nation-co.vercel.app npx playwright test   checks the live site instead.
export default defineConfig({
  testDir: 'tests/e2e',
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:4173' },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npx vite preview --configLoader native --host 127.0.0.1 --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
})
