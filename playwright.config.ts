import { defineConfig, devices } from "@playwright/test";

// Local: builds the site and serves it with `astro preview`.
// Deployed: BASE_URL=https://<preview>.vercel.app pnpm test
//   Vercel previews require login; set VERCEL_AUTOMATION_BYPASS_SECRET to get through.
const baseURL = process.env.BASE_URL ?? "http://localhost:4321";
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: [["list"]],
  use: {
    baseURL,
    contextOptions: { reducedMotion: "reduce" },
    ...(bypass && { extraHTTPHeaders: { "x-vercel-protection-bypass": bypass } }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  ...(!process.env.BASE_URL && {
    webServer: {
      command: "pnpm build && pnpm preview --port 4321",
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  }),
});
