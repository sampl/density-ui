// cspell:ignore domcontentloaded
import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run with the website preview running: node www/scripts/check-theme-first-paint.mjs.
const url = "http://127.0.0.1:7210/";
const browser = await chromium.launch({ headless: true });
let checks = 0;
try {
  for (const scenario of [
    { os: "light", expected: "light" },
    { os: "dark", expected: "dark" },
    { os: "dark", saved: "light", expected: "light" },
    { os: "light", saved: "dark", expected: "dark" },
    { os: "dark", blocked: true, expected: "dark" },
  ]) {
    const context = await browser.newContext({ colorScheme: scenario.os });
    const page = await context.newPage();
    // Keep hydration late so it cannot repair an incorrect initial palette.
    await page.route(/\.(?:js|tsx?)(?:\?|$)/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await route.continue();
    });
    await page.addInitScript(({ saved, blocked }) => {
      if (saved) localStorage.setItem("density-site-color-mode", saved);
      if (blocked) {
        Storage.prototype.getItem = () => {
          throw new Error("Storage blocked");
        };
        Storage.prototype.setItem = () => {
          throw new Error("Storage blocked");
        };
      }
      window.themeFrames = [];
      function record() {
        const shell = document.querySelector(".site-shell");
        if (shell)
          window.themeFrames.push({
            theme: shell.getAttribute("data-dn-theme"),
            scheme: getComputedStyle(shell).colorScheme,
          });
        if (window.themeFrames.length < 3) requestAnimationFrame(record);
      }
      requestAnimationFrame(record);
    }, scenario);
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.themeFrames.length === 3);
    const frames = await page.evaluate(() => window.themeFrames);
    for (const frame of frames) {
      assert.equal(frame.theme, `density-modern-${scenario.expected}`);
      assert.equal(frame.scheme, scenario.expected);
    }
    const previewTheme = await page
      .locator("[data-dn-theme-preview]")
      .first()
      .getAttribute("data-dn-theme");
    assert.equal(previewTheme, "density-modern-dark");
    if (!scenario.saved) {
      const next = scenario.os === "dark" ? "light" : "dark";
      await page.emulateMedia({ colorScheme: next });
      await page.waitForFunction(
        (mode) =>
          document
            .querySelector(".site-shell")
            ?.getAttribute("data-dn-theme") === `density-modern-${mode}`,
        next,
      );
    }
    checks++;
    await context.close();
  }
} finally {
  await browser.close();
}
console.log(`Website early-frame theme checks passed: ${checks} scenarios.`);
