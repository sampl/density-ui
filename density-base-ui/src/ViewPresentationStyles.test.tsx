import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";

const layoutCss = readFileSync("../density-css/src/layout.css", "utf8");

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = layoutCss;
  document.head.append(style);
});

const matchedDeclarations = (element: HTMLElement, property: string) =>
  Array.from(document.styleSheets).flatMap((styleSheet) =>
    Array.from(styleSheet.cssRules).flatMap((rule) => {
      if (
        !(rule instanceof CSSStyleRule) ||
        !element.matches(rule.selectorText)
      ) {
        return [];
      }

      const declaration = rule.style.getPropertyValue(property);
      return declaration === "" ? [] : [declaration];
    }),
  );

describe("View presentation styles", () => {
  it("maps flex layout attributes to layout declarations", () => {
    const view = document.createElement("div");
    view.setAttribute("data-dn-layout", "flex");
    view.setAttribute("data-dn-orientation", "horizontal");
    view.setAttribute("data-dn-justify", "between");
    view.setAttribute("data-dn-align", "center");
    view.setAttribute("data-dn-wrap", "");

    expect(matchedDeclarations(view, "display")).toContain("flex");
    expect(matchedDeclarations(view, "flex-direction")).toContain("row");
    expect(matchedDeclarations(view, "justify-content")).toContain(
      "space-between",
    );
    expect(matchedDeclarations(view, "align-items")).toContain("center");
    expect(matchedDeclarations(view, "flex-wrap")).toContain("wrap");
  });

  it("maps grid orientation to auto-flow without flex wrapping", () => {
    const view = document.createElement("div");
    view.setAttribute("data-dn-layout", "grid");
    view.setAttribute("data-dn-orientation", "vertical");
    view.setAttribute("data-dn-wrap", "");

    expect(matchedDeclarations(view, "display")).toContain("grid");
    expect(matchedDeclarations(view, "grid-auto-flow")).toContain("row");
    expect(matchedDeclarations(view, "flex-wrap")).toEqual([]);
  });

  it("uses the current gap only when no explicit gap is present", () => {
    const view = document.createElement("div");
    view.setAttribute("data-dn-layout", "flex");

    expect(matchedDeclarations(view, "gap")).toContain(
      "var(--dn-size-current-gap)",
    );

    view.setAttribute("data-dn-gap", "none");
    expect(matchedDeclarations(view, "gap")).toEqual([]);
  });
});
