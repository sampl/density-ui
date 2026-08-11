import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    "../density-css/src/presentation-panel.css",
    "utf8",
  );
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

describe("panel presentation styles", () => {
  it("uses an outline for bordered panels without adding a layout border", () => {
    const panel = document.createElement("div");
    panel.setAttribute("data-dn-presentation", "panel");
    panel.setAttribute("data-dn-border", "");

    expect(outlineDeclarationMatches(panel)).toBe(true);
    expect(borderDeclarationMatches(panel)).toBe(false);
  });
});
