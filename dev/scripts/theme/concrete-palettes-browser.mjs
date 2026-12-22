import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { densityThemes } from "../../../dist/theme/index.js";

// Run after pnpm build:package: node dev/scripts/theme/concrete-palettes-browser.mjs.
// Read actual public export targets, including standalone CSS copied into dist.
const source = (path) =>
  readFile(new URL(`../../../${path}`, import.meta.url), "utf8");
const manifest = JSON.parse(await source("package.json"));
const core = await source(manifest.exports["./core.css"]);
const ids = densityThemes.map(({ id }) => id);
const palettes = await Promise.all(
  ids.map((id) => {
    const target = manifest.exports[`./themes/${id}.css`];
    assert.equal(target, `./dist/themes/${id}.css`);
    return source(target);
  }),
);
assert.equal(ids.length, 19);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const properties = [
    "color",
    "background-color",
    "border-top-color",
    "box-shadow",
    "color-scheme",
  ];
  const sample =
    '<div class="sample" data-dn-depth="0"><a href="#test">Link</a><span class="stripe"></span><span class="chart"></span><span class="focus"></span><input /></div>';
  const specimen = (id) => `<div data-dn-theme="${id}">${sample}</div>`;
  const styles = `.sample { color: var(--dn-color-text); background: var(--dn-color-depth-0); border: 1px solid var(--dn-color-destructive); box-shadow: var(--dn-shadow-md); } .stripe { background: var(--dn-color-depth-adjacent); } .chart { color: var(--dn-color-chart-series-1); } .focus { box-shadow: var(--dn-shadow-focus); }`;
  async function inspect(selector) {
    return page.locator(selector).evaluate((element, names) => {
      const style = getComputedStyle(element);
      const values = Object.fromEntries(
        names.map((name) => [name, style.getPropertyValue(name)]),
      );
      for (const child of element.children) {
        const computed = getComputedStyle(child);
        values[child.className || child.tagName] = Object.fromEntries(
          names.map((name) => [name, computed.getPropertyValue(name)]),
        );
      }
      return values;
    }, properties);
  }
  let checks = 0;
  for (const order of [palettes, [...palettes].reverse()]) {
    await page.setContent(
      `<style>${core}\n${order.join("\n")}\n${styles}</style>${ids.map(specimen).join("")}`,
    );
    const expected = new Map();
    for (const id of ids)
      expected.set(id, await inspect(`[data-dn-theme="${id}"] .sample`));
    assert.equal(
      await page
        .locator("html")
        .evaluate((el) => getComputedStyle(el).colorScheme),
      "light",
    );
    await page.locator("body").evaluate((el, html) => {
      el.innerHTML = html;
    }, sample);
    assert.deepEqual(
      await inspect(".sample"),
      expected.get("density-modern-light"),
    );
    checks++;
    for (const id of ids) {
      await page.locator("html").evaluate((el, value) => {
        el.dataset.dnTheme = value;
      }, id);
      assert.equal(
        await page
          .locator("html")
          .evaluate((el) => getComputedStyle(el).colorScheme),
        id.endsWith("dark") ? "dark" : "light",
      );
      await page.locator("body").evaluate((el, html) => {
        el.innerHTML = html;
      }, sample);
      assert.deepEqual(
        await inspect(".sample"),
        expected.get(id),
        `${id} on the document root must match its independent palette`,
      );
      checks++;
      await page.locator("html").evaluate((el) => {
        delete el.dataset.dnTheme;
      });
      for (const inner of ids.filter((value) => value !== id)) {
        await page.locator("body").evaluate(
          (el, html) => {
            el.innerHTML = html;
          },
          `<div data-dn-theme="${id}">${specimen(inner)}</div>`,
        );
        assert.deepEqual(
          await inspect(".sample"),
          expected.get(inner),
          `${id} > ${inner} must match its independent palette`,
        );
        checks++;
      }
    }
  }
  // Plain palette wrappers preserve the inherited emphasis tier but must resolve
  // current/supporting text and the focus recipe against their local palette.
  for (const [outer, inner] of [
    ["density-modern-light", "density-modern-dark"],
    ["density-modern-dark", "density-modern-light"],
  ]) {
    for (const emphasis of ["primary", "secondary", "tertiary"]) {
      const alias =
        '<div class="alias"><span class="current"></span><span class="support"></span></div>';
      await page.addStyleTag({
        content:
          ".alias { color: var(--dn-color-text-current); box-shadow: var(--dn-shadow-focus); } .current { color: var(--dn-color-text-current); } .support { color: var(--dn-color-text-step-down); }",
      });
      await page.locator("body").evaluate((el, html) => {
        el.innerHTML = html;
      }, `<div data-dn-emphasis="${emphasis}"><div data-dn-theme="${inner}">${alias}</div></div>`);
      const local = await inspect(".alias");
      await page.locator("body").evaluate((el, html) => {
        el.innerHTML = html;
      }, `<div data-dn-theme="${outer}" data-dn-emphasis="${emphasis}"><div data-dn-theme="${inner}">${alias}</div></div>`);
      assert.deepEqual(
        await inspect(".alias"),
        local,
        `${outer} > ${inner} keeps local ${emphasis} text and focus`,
      );
      checks++;
      await page.locator("body").evaluate((el, html) => {
        el.innerHTML = html;
      }, `<div data-dn-theme="${outer}" data-dn-emphasis="${emphasis}"><div data-dn-depth="0"><div data-dn-theme="${inner}">${alias}</div></div></div>`);
      const reset = await inspect(".alias");
      await page.locator("body").evaluate((el, html) => {
        el.innerHTML = html;
      }, `<div data-dn-theme="${inner}">${alias}</div>`);
      assert.deepEqual(
        reset,
        await inspect(".alias"),
        `explicit depth restores primary before ${inner}`,
      );
      checks++;
    }
  }
  console.log(
    `Passed ${checks} computed-style checks: defaults, explicit roots, nested palettes, semantic colors, links, stripes, charts, native controls, shadows, and reversed standalone stylesheet order.`,
  );
} finally {
  await browser.close();
}
