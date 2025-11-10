import type { PlaywrightTestConfig } from "@playwright/test"

const PORT = process.env.PORT ?? "3000"

const config: PlaywrightTestConfig = {
  testDir: "./tests/e2e",
  timeout: 30 * 1000,
  workers: process.env.CI ? 2 : 1,
  expect: {
    timeout: 5 * 1000,
  },
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 10 * 1000,
  },
  webServer: {
    command: `pnpm dev`,
    port: Number(PORT),
    timeout: 120 * 1000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  reporter: [["list"], ["html", { open: "never" }]],
}

export default config


