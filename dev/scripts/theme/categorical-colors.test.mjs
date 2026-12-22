import { readFileSync } from "node:fs";
import postcss from "postcss";
import { expect, it } from "vitest";

it("derives categorical chart colors from the five hues in order", () => {
  const css = postcss.parse(
    readFileSync(
      new URL("../../../src/core/styles/internal.css", import.meta.url),
      "utf8",
    ),
  );
  const colors = new Map();
  css.walkDecls(/^--dn-color-chart-series-/, ({ prop, value }) => {
    colors.set(prop, value);
  });
  expect(colors).toEqual(
    new Map(
      ["blue", "purple", "green", "yellow", "red"].map((hue, index) => [
        `--dn-color-chart-series-${index + 1}`,
        `var(--dn-color-${hue})`,
      ]),
    ),
  );
});
