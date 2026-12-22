import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

// Run after pnpm build:package. These Core primitives back Button, Close,
// InfoHover, and ghost text fields; the Badge class exercises its local recipe.
const source = (path) =>
  readFile(new URL(`../../../${path}`, import.meta.url), "utf8");
const css = (
  await Promise.all(
    ["core.css", "react.css", "themes.css"].map((file) =>
      source(`dist/${file}`),
    ),
  )
).join("\n");
const states = [
  "normal",
  "hover",
  "focus",
  "active",
  "selected",
  "selected-active",
];
const colors = [
  "#de00aa",
  "#00acde",
  "#aade00",
  "#dd6600",
  "#6622cc",
  "#227733",
];
const browser = await chromium.launch({ headless: true });
let checks = 0;
try {
  const page = await browser.newPage();
  await page.setContent(
    `<style>${css} * { transition: none !important; }</style>`,
  );
  async function color(selector) {
    return page.locator(selector).evaluate((element) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const context = canvas.getContext("2d");
      context.fillStyle = getComputedStyle(element).color;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data];
    });
  }
  for (const [outer, inner] of [
    ["light", "dark"],
    ["dark", "light"],
  ]) {
    for (const tier of [undefined, "primary", "secondary", "tertiary"]) {
      for (const placement of tier ? ["inherited", "explicit"] : ["default"]) {
        const inherited =
          placement === "inherited" ? `data-dn-emphasis="${tier}"` : "";
        const explicit =
          placement === "explicit" ? `data-dn-emphasis="${tier}"` : "";
        const overrides =
          states
            .map(
              (state, index) =>
                `--dn-color-clickable-ghost-${state}-foreground:${colors[index]};`,
            )
            .join("") +
          "--dn-color-typable-ghost-normal-foreground:#bd4500;--dn-color-typable-ghost-focus-foreground:#005abd;";
        const probes = states
          .map(
            (state) =>
              `<button id="${state}" data-dn-clickable data-dn-appearance="ghost" ${explicit} style="color:var(--dn-clickable-${state}-foreground)">State</button><button id="semantic-${state}" data-dn-clickable="semantic-ghost" data-dn-appearance="ghost" ${explicit} style="color:var(--dn-clickable-${state}-foreground)">Menu state</button><button id="colored-${state}" data-dn-clickable="semantic-ghost" data-dn-color="destructive" data-dn-appearance="ghost" ${explicit} style="color:var(--dn-clickable-${state}-foreground)">Colored state</button>`,
          )
          .join("");
        await page.locator("body").evaluate((el, html) => {
          el.innerHTML = html;
        }, `<div data-dn-theme="density-modern-${outer}" ${inherited}><div data-dn-theme="density-modern-${inner}" style="${overrides}"><button id="button" data-dn-clickable data-dn-appearance="ghost" ${explicit}>Button</button><input id="input" data-dn-typable data-dn-appearance="ghost" ${explicit}/><span id="badge" class="dn-base-ui-badge" data-dn-appearance="ghost" ${explicit}>Badge</span>${probes}<span id="expected"></span><span id="expected-semantic" data-dn-color="destructive" style="color:var(--dn-color-current-foreground)"></span></div></div>`);
        async function expectColor(selector, value) {
          await page.locator("#expected").evaluate((el, color) => {
            el.style.color = color;
          }, value);
          assert.deepEqual(
            await color(selector),
            await color("#expected"),
            `${outer}>${inner} ${placement} ${tier ?? "default"} ${selector}`,
          );
          checks++;
        }
        const muted = `var(--dn-color-text-${tier === "tertiary" ? "tertiary" : "secondary"})`;
        for (const state of states)
          await expectColor(
            `#${state}`,
            tier === "primary"
              ? `var(--dn-color-clickable-ghost-${state}-foreground)`
              : muted,
          );
        for (const state of states) {
          await expectColor(
            `#semantic-${state}`,
            tier === "primary"
              ? `var(--dn-color-clickable-ghost-${state}-foreground)`
              : muted,
          );
          await page.locator("#expected-semantic").evaluate((el, state) => {
            el.style.color = `var(--dn-color-current-clickable-ghost-${state}-foreground)`;
          }, state);
          assert.deepEqual(
            await color(`#colored-${state}`),
            await color("#expected-semantic"),
            `${outer}>${inner} ${placement} ${tier ?? "default"} semantic ${state}`,
          );
          checks++;
        }
        await expectColor(
          "#button",
          tier === "primary"
            ? "var(--dn-color-clickable-ghost-normal-foreground)"
            : muted,
        );
        await expectColor(
          "#input",
          !tier || tier === "primary"
            ? "var(--dn-color-typable-ghost-normal-foreground)"
            : muted,
        );
        await expectColor("#badge", muted);
      }
    }
  }
  console.log(
    `Passed ${checks} nested ghost foreground checks: default, inherited/explicit tiers, six primary state overrides, semantic menu overrides, ghost inputs, and badges in both palette directions.`,
  );
} finally {
  await browser.close();
}
