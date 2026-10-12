import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:4399";

const projects = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  { name: "webkit", use: { ...devices["Desktop Safari"] } },
  { name: "iphone", use: { ...devices["iPhone 14"] } },
];

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: process.env.CI
    ? projects.filter(({ name }) => name === "chromium")
    : projects,
  webServer: {
    command: "astro preview --port 4399 --ignore-lock",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
