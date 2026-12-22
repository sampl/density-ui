import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { chromium } from "playwright";
import {
  densityAppearances,
  densityColors,
  densityEmphases,
  densityHues,
} from "../../../dist/core/index.js";
import { densityThemes } from "../../../src/theme/index.mjs";

// Build public value exports first; install Playwright Chromium separately.
// Compile current authored CSS in memory so shared dist and previews stay intact.
async function stylesheet(entry) {
  const result = await build({
    configFile: false,
    logLevel: "error",
    build: {
      write: false,
      emptyOutDir: false,
      cssCodeSplit: false,
      minify: false,
      rollupOptions: {
        input: fileURLToPath(new URL(`../${entry}`, import.meta.url)),
      },
    },
  });
  const assets = (Array.isArray(result) ? result : [result])
    .flatMap(({ output }) => output)
    .filter(
      (output) => output.type === "asset" && output.fileName.endsWith(".css"),
    );
  assert.equal(assets.length, 1, `${entry} must emit one stylesheet`);
  return String(assets[0].source);
}

assert.ok(densityHues.every((hue) => densityColors.includes(hue)));
const css = await Promise.all(
  ["core-css-entry.mjs", "themes-css-entry.mjs"].map(stylesheet),
);
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setContent(
    `<style>${css.join("\n")} input, textarea { transition: none !important; }</style>`,
  );
  const report = await page.evaluate(
    ({ themes, colors, emphases, appearances }) => {
      const properties = [
        "appearance",
        "color",
        "background-color",
        "background-image",
        "background-size",
        "background-position",
        "box-shadow",
        "opacity",
        "outline-color",
        "outline-style",
        "outline-width",
        "outline-offset",
        ...["top", "right", "bottom", "left"].flatMap((edge) =>
          ["color", "style", "width"].map((part) => `border-${edge}-${part}`),
        ),
      ];
      const failures = [];
      let checks = 0;
      function snapshot(field) {
        const style = getComputedStyle(field);
        return {
          ...Object.fromEntries(
            properties.map((name) => [name, style.getPropertyValue(name)]),
          ),
          "placeholder-color": getComputedStyle(field, "::placeholder").color,
          "placeholder-opacity": getComputedStyle(field, "::placeholder")
            .opacity,
        };
      }
      for (const theme of themes) {
        for (const emphasis of [null, ...emphases]) {
          for (const appearance of [null, ...appearances]) {
            for (const tag of ["input", "textarea"]) {
              for (const state of [
                "normal",
                "focus-visible",
                "disabled",
                "data-disabled",
              ]) {
                for (const placement of ["direct", "inherited"]) {
                  const scope = document.createElement("div");
                  scope.setAttribute("data-dn-theme", theme);
                  const field = document.createElement(tag);
                  field.setAttribute("data-dn-typable", "");
                  field.setAttribute("aria-label", "Typable color probe");
                  field.placeholder = "Placeholder";
                  if (emphasis)
                    field.setAttribute("data-dn-emphasis", emphasis);
                  if (appearance)
                    field.setAttribute("data-dn-appearance", appearance);
                  field.disabled = state === "disabled";
                  if (state === "data-disabled")
                    field.setAttribute("data-disabled", "");
                  scope.append(field);
                  document.body.replaceChildren(scope);
                  if (state === "focus-visible") field.focus();
                  const context = {
                    theme,
                    emphasis,
                    appearance,
                    tag,
                    state,
                    placement,
                  };
                  if (
                    state === "focus-visible" &&
                    !field.matches(":focus-visible")
                  ) {
                    failures.push({
                      ...context,
                      error: "Focus-visible state was not exercised",
                    });
                    return { checks, failures };
                  }
                  const baseline = snapshot(field);
                  const placeholderProbe = document.createElement("span");
                  placeholderProbe.style.color =
                    "var(--dn-color-text-placeholder)";
                  scope.append(placeholderProbe);
                  if (
                    baseline["placeholder-color"] !==
                      getComputedStyle(placeholderProbe).color ||
                    baseline["placeholder-opacity"] !== "1"
                  ) {
                    failures.push({
                      ...context,
                      error:
                        "Placeholder must use the local theme token at full opacity",
                      baseline,
                    });
                    return { checks, failures };
                  }
                  placeholderProbe.remove();
                  if (
                    baseline.appearance !== "none" ||
                    (state === "focus-visible" &&
                      baseline["outline-width"] !== "1px") ||
                    (["disabled", "data-disabled"].includes(state) &&
                      baseline.opacity !== "0.7")
                  ) {
                    failures.push({
                      ...context,
                      error: "Core field state styles were not applied",
                      baseline,
                    });
                    return { checks, failures };
                  }
                  const target = placement === "direct" ? field : scope;
                  const hueAliases = new Map();
                  for (const color of colors) {
                    target.setAttribute("data-dn-color", color);
                    hueAliases.set(
                      color,
                      getComputedStyle(target).getPropertyValue(
                        "--dn-color-current-hue",
                      ),
                    );
                    const actual = snapshot(field);
                    const difference = Object.keys(baseline).find(
                      (property) => baseline[property] !== actual[property],
                    );
                    checks++;
                    if (difference) {
                      failures.push({
                        ...context,
                        color,
                        property: difference,
                        expected: baseline[difference],
                        actual: actual[difference],
                      });
                      return { checks, failures };
                    }
                  }
                  // A missing color stylesheet would otherwise make equality vacuous.
                  if (
                    !hueAliases.get("red") ||
                    hueAliases.get("red") === hueAliases.get("blue")
                  ) {
                    failures.push({
                      ...context,
                      error: "Named hue contexts were not applied",
                    });
                    return { checks, failures };
                  }
                }
              }
            }
          }
        }
      }
      const outer = document.createElement("div");
      outer.setAttribute("data-dn-theme", "density-acid-dark");
      outer.style.setProperty("--dn-color-text-placeholder", "#ff00ff");
      const inner = document.createElement("div");
      inner.setAttribute("data-dn-theme", "density-modern-light");
      const field = document.createElement("input");
      field.setAttribute("data-dn-typable", "");
      field.placeholder = "Nested placeholder";
      const probe = document.createElement("span");
      probe.style.color = "var(--dn-color-text-tertiary)";
      inner.append(field, probe);
      outer.append(inner);
      document.body.replaceChildren(outer);
      assertPlaceholder(
        getComputedStyle(probe).color,
        "Nested themes must resolve their own tertiary fallback",
      );
      inner.style.setProperty("--dn-color-text-placeholder", "#0000ff");
      assertPlaceholder(
        "rgb(0, 0, 255)",
        "Local placeholder overrides must take precedence",
      );
      function assertPlaceholder(expected, error) {
        checks++;
        const actual = getComputedStyle(field, "::placeholder").color;
        if (actual !== expected) failures.push({ error, expected, actual });
      }
      return { checks, failures };
    },
    {
      themes: densityThemes.map(({ id }) => id),
      colors: [...densityColors],
      emphases: [...densityEmphases],
      appearances: [...densityAppearances],
    },
  );
  assert.deepEqual(
    report.failures,
    [],
    "Typable color context must preserve each field's state styling",
  );
  const depthColors = await page.evaluate(() => {
    document.body.innerHTML = `
      <section data-dn-theme="outer" style="--dn-color-depth-3: purple; --dn-color-depth--3: gray;">
        <div id="outer-raised" data-dn-depth="3"></div>
        <section data-dn-theme="inner" style="--dn-color-depth-0: white; --dn-color-depth-1: orange; --dn-color-depth--2: yellow;">
          <div id="inner-raised" data-dn-depth="3"></div>
          <div id="inner-recessed" data-dn-depth="-3"></div>
          <section data-dn-theme="base-only" style="--dn-color-depth-0: pink;">
            <div id="base-only-raised" data-dn-depth="3"></div>
          </section>
        </section>
      </section>`;
    return [
      "outer-raised",
      "inner-raised",
      "inner-recessed",
      "base-only-raised",
    ].map(
      (id) => getComputedStyle(document.getElementById(id)).backgroundColor,
    );
  });
  assert.deepEqual(
    depthColors,
    [
      "rgb(128, 0, 128)",
      "rgb(255, 165, 0)",
      "rgb(255, 255, 0)",
      "rgb(255, 192, 203)",
    ],
    "Depth fallback must resolve one step at a time inside the active theme",
  );
  console.log(
    `Passed ${report.checks} typable color-independence checks across ${densityThemes.length} themes, direct/inherited colors, emphasis/appearance defaults and values, input/textarea elements, focus, and disabled states.`,
  );
} finally {
  await browser.close();
}
