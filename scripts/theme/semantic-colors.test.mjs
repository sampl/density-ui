import { readFile } from "node:fs/promises";
import postcss from "postcss";
import { expect, it } from "vitest";

function source(file) {
  return readFile(new URL(`../../${file}`, import.meta.url), "utf8");
}

it("declares color defaults at theme boundaries below authored styles", async () => {
  const css = postcss.parse(
    await source("src/core/styles/semantic-colors.css"),
  );
  const defaults = new Map();
  css.walkDecls(({ parent, prop, value }) => {
    expect(parent.selector).toBe(
      ":where(:root, [data-dn-theme], [data-dn-color-mode])",
    );
    expect(parent.parent.name).toBe("layer");
    defaults.set(prop, value);
  });
  expect(defaults).toEqual(
    new Map([
      ["--dn-color-destructive", "var(--dn-color-red)"],
      ["--dn-color-warning", "var(--dn-color-yellow)"],
      ["--dn-color-success", "var(--dn-color-green)"],
      ["--dn-color-chart-negative", "var(--dn-color-destructive)"],
      ["--dn-color-chart-positive", "var(--dn-color-success)"],
      ["--dn-color-map-compass-north", "var(--dn-color-red)"],
      ["--dn-color-map-location", "var(--dn-color-blue)"],
    ]),
  );
  expect(await source("src/core/styles/index.css")).toContain(
    '@import "./semantic-colors.css";',
  );
});
