import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("clears Acid stripe overrides in a nested concrete palette", () => {
  // Each boundary resets optional stripe overrides against its own palette.
  const style = document.createElement("style");
  style.textContent = ["acid-dark", "catppuccin-light"]
    .map((theme) =>
      readFileSync(`src/theme/themes/density-${theme}.css`, "utf8"),
    )
    .join("\n");
  const outer = document.createElement("div");
  outer.setAttribute("data-dn-theme", "density-acid-dark");
  const inner = document.createElement("div");
  inner.setAttribute("data-dn-theme", "density-catppuccin-light");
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
