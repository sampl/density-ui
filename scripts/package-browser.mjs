import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

export async function checkBrowser(directory, screenshot) {
  const server = spawn(
    "pnpm",
    ["exec", "vite", "--host", "127.0.0.1", "--port", "0"],
    { cwd: directory, stdio: ["ignore", "pipe", "pipe"] },
  );
  let output = "";
  const serverUrl = new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error(`Consumer server timed out: ${output}`)),
      30000,
    );
    server.on("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Consumer server exited ${code}: ${output}`));
    });
    const collect = (data) => {
      output += data.toString();
      const match = output
        .replace(/\u001b\[[0-9;]*m/g, "")
        .match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) {
        clearTimeout(timeout);
        resolve(match[0]);
      }
    };
    server.stdout.on("data", collect);
    server.stderr.on("data", collect);
  });
  let browser;
  try {
    const url = await serverUrl;
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url);
    await page.getByRole("button", { name: "Count 0", exact: true }).click();
    await page.getByRole("button", { name: "Count 1", exact: true }).waitFor();
    await page
      .getByRole("textbox", { name: "Name", exact: true })
      .fill("Density archive");
    assert.equal(
      await page.getByTestId("value").textContent(),
      "Density archive",
    );
    const trigger = page.getByRole("button", {
      name: "Open dialog",
      exact: true,
    });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Package dialog" });
    await dialog.waitFor();
    assert(
      await dialog.evaluate((node) => node.contains(document.activeElement)),
      "Dialog did not receive focus",
    );
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(
      await trigger.evaluate((node) => node === document.activeElement),
      "Dialog did not restore focus",
    );
    const chart = page.getByRole("img", { name: "Test chart", exact: true });
    await chart.waitFor();
    assert(
      (await chart.locator("svg").count()) ||
        (await page.locator("svg[aria-label='Test chart']").count()),
      "Chart did not render SVG",
    );
    const chartBox = await chart.boundingBox();
    assert(chartBox.width > 0 && chartBox.height > 0, "Chart was not measured");
    const regularHeight = (
      await page
        .getByRole("button", { name: "Count 1", exact: true })
        .boundingBox()
    ).height;
    const smallHeight = (
      await page
        .getByRole("button", { name: "Nested size", exact: true })
        .boundingBox()
    ).height;
    assert(smallHeight < regularHeight, "Nested size scope did not apply");
    const styles = [];
    for (const theme of ["density-modern", "density-solarized"])
      for (const mode of ["light", "dark"]) {
        await page.evaluate(
          ({ theme, mode }) => {
            document.body.dataset.dnTheme = `${theme}-${mode}`;
          },
          { theme, mode },
        );
        const controlStyle = await page
          .getByRole("button", { name: "Count 1", exact: true })
          .evaluate(async (node) => {
            // Read settled styles because clickable colors transition between themes.
            getComputedStyle(node).color;
            await Promise.all(
              node.getAnimations().map((animation) => animation.finished),
            );
            return {
              theme: document.body.dataset.dnTheme,
              mode: document.body.dataset.dnTheme.endsWith("-dark")
                ? "dark"
                : "light",
              height: node.getBoundingClientRect().height,
              fontSize: getComputedStyle(node).fontSize,
              color: getComputedStyle(node).color,
              background: getComputedStyle(node).backgroundColor,
              fontFamily: getComputedStyle(node).fontFamily,
            };
          });
        await trigger.click();
        await dialog.waitFor();
        const portalStyle = await dialog.evaluate(async (node) => {
          await Promise.all(
            node.getAnimations().map((animation) => animation.finished),
          );
          const surface = document.createElement("span");
          surface.style.backgroundColor = "var(--dn-color-surface)";
          node.append(surface);
          const expectedBackground = getComputedStyle(surface).backgroundColor;
          surface.remove();
          return {
            expectedBackground,
            outsideApplicationRoot: !document
              .getElementById("root")
              .contains(node),
            background: getComputedStyle(node).backgroundColor,
            color: getComputedStyle(node).color,
          };
        });
        assert(
          portalStyle.outsideApplicationRoot,
          "Dialog is not portalled outside the application root",
        );
        assert.notEqual(
          portalStyle.background,
          "rgba(0, 0, 0, 0)",
          "Dialog anatomy stylesheet is missing",
        );
        assert.equal(
          portalStyle.background,
          portalStyle.expectedBackground,
          "Portal did not consume its theme surface token",
        );
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        styles.push({ ...controlStyle, portal: portalStyle });
      }
    for (const offset of [0, 2]) {
      assert.notEqual(
        styles[offset].background,
        styles[offset + 1].background,
        `${styles[offset].theme} light and dark control backgrounds did not differ`,
      );
    }
    assert.notEqual(
      styles[0].portal.background,
      styles[1].portal.background,
      "Modern light and dark portal surfaces did not differ",
    );
    assert.notEqual(
      styles[0].background,
      styles[2].background,
      "Built-in themes did not render distinct light control backgrounds",
    );
    assert(styles.every((style) => style.height > 0 && style.fontSize !== ""));
    // Existing app styles are loaded after Density, and a nested scope changes a child control's inherited size.
    await page.addStyleTag({ content: "body { margin: 13px; }" });
    assert.equal(
      await page
        .locator("body")
        .evaluate((node) => getComputedStyle(node).margin),
      "13px",
    );
    await page.screenshot({ path: screenshot, fullPage: true });
    assert.deepEqual(errors, []);
    return {
      interactions: [
        "button",
        "controlled input",
        "dialog focus/dismissal/restoration",
        "measured chart",
      ],
      styles,
    };
  } finally {
    await browser?.close();
    server.kill();
  }
}
