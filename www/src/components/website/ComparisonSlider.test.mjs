import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const component = readFileSync(
  new URL("./ComparisonSlider.astro", import.meta.url),
  "utf8",
);

test("the reveal, divider, and scrubber share one bounded position", () => {
  expect(component).toMatch(
    /--comparison-position:\s*clamp\(\s*var\(--comparison-edge-inset\),\s*var\(--comparison-requested-position, 50%\),\s*calc\(100% - var\(--comparison-edge-inset\)\)\s*\);/,
  );
  expect(component).toMatch(
    /\.comparison-layer-left\s*\{[^}]*clip-path: inset\(0 calc\(100% - var\(--comparison-position\)\) 0 0\);/,
  );
  for (const part of ["divider", "handle"]) {
    expect(component).toMatch(
      new RegExp(
        `\\.comparison-${part}\\s*\\{[^}]*left: var\\(--comparison-position\\);`,
      ),
    );
  }
});

test("the edge inset keeps the scrubber and its focus ring inside the frame", () => {
  expect(component).toMatch(
    /--comparison-edge-inset:\s*calc\(var\(--comparison-handle-radius\) \+ 4px\);/,
  );
});

test("the scrubber moves continuously rather than in whole-percent steps", () => {
  expect(component).toMatch(/<input type="range" min="0" max="100" step="any"/);
});
