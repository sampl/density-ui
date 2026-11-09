import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("clears Acid stripe overrides in a nested named color mode", () => {
  // Both palette selectors match an explicit nested mode.
  const style = document.createElement("style");
  style.textContent = ["acid", "catppuccin"]
    .map((theme) =>
      readFileSync(`src/theme/themes/density-${theme}.css`, "utf8"),
    )
    .join("\n");
  const outer = document.createElement("div");
  outer.setAttribute("data-dn-theme", "density-acid");
  const inner = document.createElement("div");
  inner.setAttribute("data-dn-theme", "density-catppuccin");
  inner.setAttribute("data-dn-color-mode", "light");
  outer.append(inner);
  document.head.append(style);
  document.body.append(outer);
  try {
    const stripe = "--dn-color-depth-stripe-0";
    expect(getComputedStyle(outer).getPropertyValue(stripe)).toBe(
      "var(--dn-color-depth-1)",
    );
    expect(getComputedStyle(inner).getPropertyValue(stripe)).toBe("initial");
  } finally {
    outer.remove();
    style.remove();
  }
});
