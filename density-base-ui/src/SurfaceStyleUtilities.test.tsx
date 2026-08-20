import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = [
    readFileSync("../density-css/src/internal.css", "utf8"),
  ].join("\n");
  document.head.append(style);
});

const outlineDeclarationMatches = (element: HTMLElement) =>
  Array.from(document.styleSheets).some((styleSheet) =>
    Array.from(styleSheet.cssRules).some((rule) => {
      if (!(rule instanceof CSSStyleRule)) {
        return false;
      }

      return (
        element.matches(rule.selectorText) &&
        rule.style.outline === "1px solid var(--dn-color-border)"
      );
    }),
  );

const borderDeclarationMatches = (element: HTMLElement) =>
  Array.from(document.styleSheets).some((styleSheet) =>
    Array.from(styleSheet.cssRules).some((rule) => {
      if (!(rule instanceof CSSStyleRule)) {
        return false;
      }

      return (
        element.matches(rule.selectorText) &&
        rule.style.getPropertyValue("border") !== ""
      );
    }),
  );

describe("surface style utilities", () => {
  it("uses an outline for bordered surfaces without adding a layout border", () => {
    const surface = document.createElement("div");
    surface.setAttribute("data-dn-border", "border");

    expect(outlineDeclarationMatches(surface)).toBe(true);
    expect(borderDeclarationMatches(surface)).toBe(false);
  });
});
