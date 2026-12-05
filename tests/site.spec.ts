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

test("every work card shows its year and links out", async ({ page }) => {
  await page.goto("/");
  const items = page.locator("[data-work-item]");
  await expect(items).toHaveCount(workItemCount);
  for (const item of await items.all()) {
    await expect(item.locator(".card-year")).toHaveText(/^(\d{2}\.)?\d{4}$/);
    await expect(item.locator("a[href^='http']").first()).toBeVisible();
  }
});

test("the video surface pauses and resumes playback", async ({ page, isMobile }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const card = page.getByRole("article", { name: "DashVMC" });
  const video = card.locator("video");
  const toggle = card.getByRole("button", { name: /^(Play|Pause) DashVMC video$/ });
  await toggle.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", false);
  await expect(toggle).toHaveAccessibleName("Pause DashVMC video");

  const nearCorner = { position: { x: 24, y: 24 } };
  if (isMobile) await toggle.tap(nearCorner);
  else await toggle.click(nearCorner);
  await expect(video).toHaveJSProperty("paused", true);
  await expect(toggle).toHaveAccessibleName("Play DashVMC video");
  await expect(card.locator(".loop-badge")).toHaveCSS("opacity", "1");
  await toggle.screenshot({ path: testInfo.outputPath("paused-video.png"), animations: "disabled" });

  await page.locator("#about h2").scrollIntoViewIfNeeded();
  await expect(toggle).not.toBeInViewport();
  await toggle.scrollIntoViewIfNeeded();
  await expect(toggle).toBeInViewport();
  await expect(video).toHaveJSProperty("paused", true);

  if (isMobile) await toggle.tap();
  else await toggle.press("Space");
  await expect(video).toHaveJSProperty("paused", false);
  await expect(toggle).toHaveAccessibleName("Pause DashVMC video");
});

test("the header name folds on scroll while its height stays fixed", async ({ page, isMobile }) => {
  await page.goto("/");
  const header = page.locator("[data-site-header]");
  const expectedHeight = isMobile ? "56px" : "60px";
  await expect(header).not.toHaveClass(/is-compact/);
  await expect(header).toHaveCSS("height", expectedHeight);
  await page.mouse.wheel(0, 600);
  await expect(header).toHaveClass(/is-compact/);
  await expect(header).toHaveCSS("height", expectedHeight);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveClass(/is-compact/);
});

test("the section underline follows navigation direction", async ({ page, isMobile }, testInfo) => {
  test.skip(isMobile, "desktop navigation only");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");

  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const work = nav.getByRole("link", { name: "Work" });
  const about = nav.getByRole("link", { name: "About" });
  const origins = () => Promise.all([work, about].map((link) => link.evaluate((anchor) =>
    parseFloat(getComputedStyle(anchor, "::after").transformOrigin) > 0 ? "right" : "left",
  )));

  await expect(work).toHaveAttribute("aria-current", "location");
  await expect.poll(origins).toEqual(["left", "left"]);

  await about.click();
  await page.mouse.move(0, 0);
  await expect(about).toHaveAttribute("aria-current", "location");
  await expect.poll(origins).toEqual(["right", "left"]);

  await page.locator("#work").evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
  await expect(work).toHaveAttribute("aria-current", "location");
  await expect.poll(origins).toEqual(["right", "left"]);
  await page.screenshot({ path: testInfo.outputPath("section-underline.png"), animations: "disabled" });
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

test("the DashVMC page renders and fits the screen", async ({ page }, testInfo) => {
  const errors = trackErrors(page);
  await page.goto("/dash-vmc/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Learning to play Geometry Dash in imagination");
  // The paper links to #dreams.
  await expect(page.locator("#dreams")).toBeAttached();
  for (const id of ["method", "dreams", "results", "speed", "limits", "cite"]) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
  }
  // Open the exact values too: the table must scroll inside its box, not widen the page.
  await page.locator("details summary").first().click();
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("main *")]
      .filter((element) => !element.parentElement?.closest(".table-scroll, pre") && element.getBoundingClientRect().right > width + 1)
      .map((element) => element.className || element.tagName);
  });
  expect(overflow).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath("dash-vmc.png"), fullPage: true });
  expect(errors).toEqual([]);
});

test("old DashVMC anchors land on the new sections", async ({ page }) => {
  await page.goto("/dash-vmc/#play-dream");
  await expect(page).toHaveURL(/\/dash-vmc\/#dreams$/);
});

test("the dream player downloads nothing until asked", async ({ page }) => {
  const modelRequests: string[] = [];
  page.on("request", (request) => {
    if (/tariolle\.github\.io|cdn\.jsdelivr\.net/.test(request.url())) modelRequests.push(request.url());
  });
  await page.goto("/dash-vmc/#dreams");
  const player = page.locator("[data-dream-player]");
  await player.scrollIntoViewIfNeeded();
  await expect(player.getByRole("button", { name: "Load the world model" })).toBeVisible();
  await expect(player.locator("[data-panel]")).toHaveAttribute("inert", "");
  await page.waitForTimeout(500);
  expect(modelRequests).toEqual([]);
});
