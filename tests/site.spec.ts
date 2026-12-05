import { readdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const workItemCount = readdirSync("src/content/work").filter((file) => file.endsWith(".md")).length;

// Collects uncaught errors and console errors, ignoring third-party requests the test blocks.
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("ERR_FAILED")) errors.push(message.text());
  });
  return errors;
}

test.beforeEach(async ({ page }) => {
  // Keep runs deterministic and avoid the GitHub API rate limit.
  // /_vercel/* (Analytics) only exists on Vercel deployments.
  await page.route(/api\.github\.com|\/_vercel\//, (route) => route.abort());
});

test("homepage renders every section without errors", async ({ page }, testInfo) => {
  const errors = trackErrors(page);
  await page.goto("/");

  await expect(page).toHaveTitle("Florent Tariolle");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I build deep neural networks that think, predict and act.");
  await expect(page.locator("#about h2")).toBeVisible();
  await expect(page.locator("[data-work-item]")).toHaveCount(workItemCount);

  // Astro skips optimized images it cannot generate without failing the build.
  // Work images are lazy-loaded, so bring each one into view first.
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "no horizontal scroll").toBeLessThanOrEqual(0);

  // Saved for visual review, not compared against a baseline.
  await page.screenshot({ path: testInfo.outputPath("home.png"), fullPage: true });
  expect(errors).toEqual([]);
});

test("work filters narrow the list", async ({ page }) => {
  await page.goto("/");
  const items = page.locator("[data-work-item]");

  await page.locator("[data-work-filter=publications]").click();
  await expect(page).toHaveURL(/filter=publications/);
  for (const item of await items.filter({ visible: true }).all()) {
    await expect(item).toHaveAttribute("data-work-categories", /publications/);
  }

  await page.locator("[data-work-filter=all]").click();
  await expect(page).not.toHaveURL(/filter=/);
  await expect(items.filter({ visible: true })).toHaveCount(workItemCount);

  await page.goto("/?filter=projects");
  await expect(page.locator("[data-work-filter=projects]")).toHaveAttribute("aria-pressed", "true");
  for (const item of await items.filter({ visible: true }).all()) {
    await expect(item).toHaveAttribute("data-work-categories", /projects/);
  }
});

test("the header name folds to its short form on scroll", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("[data-site-header]");
  await expect(header).not.toHaveClass(/is-compact/);
  await page.mouse.wheel(0, 600);
  await expect(header).toHaveClass(/is-compact/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveClass(/is-compact/);
});

test("internal links and the CV resolve", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.locator("a[href]").evaluateAll((links) =>
    links.map((link) => (link as HTMLAnchorElement).href).filter((href) => href.startsWith(location.origin)),
  );
  const paths = new Set(hrefs.map((href) => new URL(href).pathname));

  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBeLessThan(400);
  }
  const cv = await request.get("/cv.pdf");
  expect(cv.headers()["content-type"]).toContain("pdf");
});

test("unknown pages show the 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Outside the field.");
});

test("mobile menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /Work/ }).click();
  await expect(menu).toBeHidden();
});
