import { readFile } from "node:fs/promises";
import postcss from "postcss";
import { expect, it } from "vitest";

function source(file) {
  return readFile(new URL(`../../${file}`, import.meta.url), "utf8");
}

it("declares semantic defaults at theme boundaries below authored styles", async () => {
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
    ]),
  );
  expect(await source("src/core/styles/index.css")).toContain(
    '@import "./semantic-colors.css";',
  );
});
