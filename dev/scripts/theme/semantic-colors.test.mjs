import { readFile } from "node:fs/promises";
import postcss from "postcss";
import { expect, it } from "vitest";

function source(file) {
  return readFile(new URL(`../../../${file}`, import.meta.url), "utf8");
}

it("declares color defaults at theme boundaries below authored styles", async () => {
  const css = postcss.parse(
    await source("src/core/styles/semantic-colors.css"),
  );
  const defaults = new Map();
  css.walkDecls(({ parent, prop, value }) => {
    expect(parent.selector).toBe(":where(:root, [data-dn-theme])");
    expect(parent.parent.name).toBe("layer");
    expect(parent.parent.params).toBe("density-theme-defaults");
    defaults.set(prop, value.replace(/\s/g, ""));
  });
  expect(
    new Map([...defaults].filter(([name]) => name.startsWith("--dn-color-"))),
  ).toEqual(
    new Map([
      ["--dn-color-border-strong", "var(--dn-color-border)"],
      ["--dn-color-destructive", "var(--dn-color-red)"],
      ["--dn-color-warning", "var(--dn-color-yellow)"],
      ["--dn-color-success", "var(--dn-color-green)"],
      ["--dn-color-chart-axis", "var(--dn-color-border-strong)"],
      ["--dn-color-chart-grid", "var(--dn-color-border)"],
      ["--dn-color-chart-label", "var(--dn-color-text-secondary)"],
      ["--dn-color-chart-negative", "var(--dn-color-destructive)"],
      ["--dn-color-chart-positive", "var(--dn-color-success)"],
      ["--dn-color-map-compass-north", "var(--dn-color-red)"],
      ["--dn-color-map-location", "var(--dn-color-blue)"],
      ["--dn-color-text-placeholder", "var(--dn-color-text-tertiary)"],
      ["--dn-color-depth--3", "var(--dn-color-depth--2)"],
      ["--dn-color-depth--2", "var(--dn-color-depth--1)"],
      ["--dn-color-depth--1", "var(--dn-color-depth-0)"],
      ["--dn-color-depth-1", "var(--dn-color-depth-0)"],
      ["--dn-color-depth-2", "var(--dn-color-depth-1)"],
      ["--dn-color-depth-3", "var(--dn-color-depth-2)"],
      ...["primary", "secondary", "outline", "ghost"].flatMap((emphasis) =>
        [
          "normal",
          "hover",
          "active",
          "focus",
          "selected",
          "selected-active",
        ].map((state) => [
          `--dn-color-clickable-${emphasis}-${state}-foreground`,
          emphasis === "primary"
            ? "var(--dn-color-text-inverted)"
            : "var(--dn-color-text)",
        ]),
      ),
      ...["primary", "secondary"].flatMap((emphasis) =>
        [
          "normal",
          "hover",
          "active",
          "focus",
          "disabled",
          "selected",
          "selected-active",
        ].map((state) => [
          `--dn-color-clickable-${emphasis}-${state}-border`,
          `var(--dn-color-clickable-${emphasis}-${state}-background)`,
        ]),
      ),
      ...["primary", "secondary", "outline", "ghost"].flatMap((emphasis) =>
        ["normal", "focus", "disabled"].map((state) => [
          `--dn-color-typable-${emphasis}-${state}-foreground`,
          "var(--dn-color-text)",
        ]),
      ),
    ]),
  );
  for (const depth of [-3, -2, -1, 0, 1, 2, 3]) {
    expect(defaults.get(`--dn-background-image-depth-${depth}`)).toBe("none");
    expect(defaults.get(`--dn-shadow-depth-${depth}-edge`)).toBe(
      "0000transparent",
    );
    expect(defaults.get(`--dn-shadow-depth-${depth}-elevation`)).toBe(
      "0000transparent",
    );
  }
  expect(defaults.get("--dn-background-image-clickable-hover")).toBe(
    "var(--dn-background-image-clickable-normal)",
  );
  expect(defaults.get("--dn-background-image-clickable-disabled")).toBe("none");
  expect(defaults.get("--dn-shadow-clickable-selected-edge")).toBe(
    "var(--dn-shadow-clickable-active-edge)",
  );
  expect(defaults.get("--dn-background-image-typable-focus")).toBe(
    "var(--dn-background-image-typable-normal)",
  );
  expect(await source("src/core/styles/index.css")).toContain(
    '@import "./semantic-colors.css";',
  );
});
