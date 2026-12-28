import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --ignore-lock',
    url: baseURL,
    env: { ASTRO_TELEMETRY_DISABLED: '1' },
  },
});
