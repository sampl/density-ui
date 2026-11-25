import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const style = document.createElement("style");
beforeAll(() => {
  style.textContent = readFileSync("src/core/styles/title-pair.css", "utf8");
  document.head.append(style);
});
afterAll(() => style.remove());
const declarations = (element: Element, property: string) =>
  Array.from(style.sheet!.cssRules).flatMap((rule) =>
    rule instanceof CSSStyleRule &&
    element.matches(rule.selectorText) &&
    rule.style.getPropertyValue(property)
      ? [rule.style.getPropertyValue(property)]
      : [],
  );
function pair() {
  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-dn-title-pair", "");
  wrapper.innerHTML =
    "<h2 data-dn-title-pair-title>Title</h2><p data-dn-title-pair-subtitle>Subtitle</p>";
  return wrapper;
}
describe("Core title pair", () => {
  it("ships through Core CSS independently of React styles", () => {
    expect(readFileSync("src/core/styles/index.css", "utf8")).toContain(
      '@import "./title-pair.css"',
    );
    expect(
      readFileSync("src/core/styles/title-pair.css", "utf8"),
    ).not.toContain("dn-base-ui");
  });

  it("stacks direct title and subtitle with a compact non-zero gap", () => {
    const wrapper = pair();
    expect(declarations(wrapper, "display")).toEqual(["flex"]);
    expect(declarations(wrapper, "flex-direction")).toEqual(["column"]);
    expect(declarations(wrapper, "gap")).toEqual(["1px"]);
    for (const child of wrapper.children) {
      expect(declarations(child, "line-height")).toEqual([
        "var(--dn-size-current-title-line)",
      ]);
      expect(declarations(child, "margin")).toEqual(["0"]);
      expect(declarations(child, "font-weight")).toEqual([]);
      expect(declarations(child, "white-space")).toEqual([]);
    }
    expect(declarations(wrapper.children[0], "font-size")).toEqual([
      "var(--dn-size-current-font)",
    ]);
    expect(declarations(wrapper.children[1], "font-size")).toEqual([
      "var(--dn-size-step-down-font)",
    ]);
  });
  it("aligns horizontal pairs on their baseline with a size-aware gap", () => {
    const wrapper = pair();
    wrapper.setAttribute("data-dn-orientation", "horizontal");
    expect(declarations(wrapper, "flex-direction").at(-1)).toBe("row");
    expect(declarations(wrapper, "align-items").at(-1)).toBe("baseline");
    expect(declarations(wrapper, "gap").at(-1)).toBe(
      "var(--dn-size-current-gap)",
    );
  });
  it("does not style descendants without a direct pair parent or reserve an absent subtitle", () => {
    const wrapper = pair();
    const nested = document.createElement("section");
    nested.innerHTML =
      "<span data-dn-title-pair-subtitle>Nested content</span>";
    wrapper.append(nested);
    expect(declarations(nested.firstElementChild!, "font-size")).toEqual([]);
    wrapper.children[1].remove();
    expect(declarations(wrapper, "min-height")).toEqual([]);
    expect(declarations(wrapper, "padding")).toEqual([]);
  });
  it("uses zero-specificity selectors so components can retain local presentation", () => {
    for (const rule of Array.from(style.sheet!.cssRules)) {
      if (rule instanceof CSSStyleRule)
        expect(rule.selectorText).toMatch(/^:where\(/);
    }
  });
});
