import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { densityDepths } from "./index";

const style = document.createElement("style");
const channels = [
  "background-image",
  "shadow-edge",
  "shadow-elevation",
] as const;
const zeroShadow = "0 0 0 0 transparent";

beforeAll(() => {
  style.textContent = readFileSync("src/core/styles/effects.css", "utf8");
  document.head.append(style);
});
afterAll(() => style.remove());

function surface(attributes: Record<string, string> = {}) {
  const element = document.createElement("div");
  for (const [name, value] of Object.entries(attributes))
    element.setAttribute(name, value);
  return element;
}

function declarations(element: Element, states: string[] = []) {
  const values: Record<string, string> = {};
  for (const rule of Array.from(style.sheet!.cssRules)) {
    if (!(rule instanceof CSSStyleRule)) continue;
    // jsdom cannot synthesize pointer state; keep the authored state selectors.
    const selector = rule.selectorText.replace(
      /:(hover|active|focus-visible)\b/g,
      (_, state: string) => (states.includes(state) ? ":is(*)" : ":not(*)"),
    );
    if (!element.matches(selector)) continue;
    for (const property of Array.from(rule.style))
      values[property] = rule.style
        .getPropertyValue(property)
        .trim()
        .replace(/\s+/g, " ")
        .replace(/var\( /g, "var(")
        .replace(/ \)/g, ")");
  }
  return values;
}

function recipe(element: Element, states: string[] = []) {
  const values = declarations(element, states);
  return channels.map((channel) => values[`--dn-effect-${channel}`]);
}

function expectedRecipe(kind: string) {
  const [family, ...suffix] = kind.split("/");
  const name = `${family}-${suffix.join("-")}`;
  return [
    `var(--dn-background-image-${name}, none)`,
    `var(--dn-shadow-${name}-edge, ${zeroShadow})`,
    `var(--dn-shadow-${name}-elevation, ${zeroShadow})`,
  ];
}

describe("Core surface effects", () => {
  it("ships with Core independently of React", () => {
    expect(readFileSync("src/core/styles/index.css", "utf8")).toContain(
      '@import "./effects.css"',
    );
    expect(style.textContent).not.toContain("dn-base-ui");
  });

  it.each(densityDepths)(
    "selects the full absolute depth %s recipe",
    (depth) => {
      expect(recipe(surface({ "data-dn-depth": String(depth) }))).toEqual(
        expectedRecipe(`depth/${depth}`),
      );
    },
  );

  it("does not paint a wrapper without an explicit surface attribute", () => {
    const parent = surface({ "data-dn-depth": "-2" });
    const child = surface();
    parent.append(child);
    expect(declarations(child)).toEqual({});
  });

  it("resets effects on each new painter instead of reusing a parent recipe", () => {
    const parent = surface({ "data-dn-depth": "-2" });
    const child = surface({ "data-dn-clickable": "" });
    parent.append(child);
    expect(recipe(child)).toEqual(expectedRecipe("clickable/normal"));
    expect(recipe(surface({ "data-dn-shadow": "xs" }))).toEqual([
      "none",
      zeroShadow,
      "var(--dn-shadow-xs)",
    ]);
  });

  it.each([
    [[], "normal"],
    [["hover"], "hover"],
    [["focus-visible"], "focus"],
    [["hover", "active"], "active"],
  ] as const)("uses the filled control recipe for %j", (states, state) => {
    expect(recipe(surface({ "data-dn-clickable": "" }), [...states])).toEqual(
      expectedRecipe(`clickable/${state}`),
    );
  });

  it("keeps selected and selected-active distinct from pointer hover", () => {
    const selected = surface({ "data-dn-clickable": "", "data-selected": "" });
    expect(recipe(selected, ["hover", "focus-visible"])).toEqual(
      expectedRecipe("clickable/selected"),
    );
    expect(recipe(selected, ["hover", "active"])).toEqual(
      expectedRecipe("clickable/selected-active"),
    );
    selected.setAttribute("data-disabled", "");
    selected.setAttribute("data-pressed", "");
    expect(recipe(selected, ["hover", "focus-visible", "active"])).toEqual(
      expectedRecipe("clickable/disabled"),
    );
  });

  it.each(["outline", "ghost"])(
    "does not add dimensional effects to %s controls",
    (appearance) => {
      for (const primitive of ["clickable", "typable"]) {
        const element = surface({
          [`data-dn-${primitive}`]: "",
          "data-dn-appearance": appearance,
          "data-selected": "",
          "data-pressed": "",
        });
        expect(recipe(element, ["hover", "active", "focus-visible"])).toEqual([
          "none",
          zeroShadow,
          zeroShadow,
        ]);
      }
    },
  );

  it("uses the field focus and disabled recipes on native editing elements", () => {
    const input = document.createElement("input");
    input.setAttribute("data-dn-typable", "");
    expect(recipe(input)).toEqual(expectedRecipe("typable/normal"));
    expect(recipe(input, ["focus-visible"])).toEqual(
      expectedRecipe("typable/focus"),
    );
    input.disabled = true;
    expect(recipe(input, ["focus-visible"])).toEqual(
      expectedRecipe("typable/disabled"),
    );
  });

  it("keeps explicit depth ahead of clickable state on the same element", () => {
    const element = surface({
      "data-dn-depth": "1",
      "data-dn-clickable": "",
      "data-selected": "",
    });
    expect(recipe(element, ["hover", "active", "focus-visible"])).toEqual(
      expectedRecipe("depth/1"),
    );
  });

  it("replaces only elevation when a surface requests a size shadow", () => {
    const element = surface({ "data-dn-depth": "-1", "data-dn-shadow": "md" });
    expect(recipe(element)).toEqual([
      ...expectedRecipe("depth/-1").slice(0, 2),
      "var(--dn-shadow-md)",
    ]);
    expect(declarations(element)["box-shadow"]).toBe(
      "var(--dn-effect-shadow-edge), var(--dn-effect-shadow-elevation)",
    );
    element.setAttribute("data-dn-shadow", "none");
    expect(declarations(element)["box-shadow"]).toBe("none");
    expect(recipe(element)[0]).toBe(expectedRecipe("depth/-1")[0]);
  });

  it("does not reset a caller background on a shadow-only element", () => {
    const element = surface({ "data-dn-shadow": "xs" });
    expect(declarations(element)["background"]).toBeUndefined();
    expect(declarations(element)["background-image"]).toBeUndefined();
  });

  it("uses transparent-zero layers so neutral shadows remain valid in a list", () => {
    const element = surface({
      "data-dn-clickable": "",
      "data-dn-appearance": "ghost",
    });
    const values = declarations(element);
    const composed = values["box-shadow"].replace(
      /var\((--dn-effect-shadow-(?:edge|elevation))\)/g,
      (_, name: string) => values[name],
    );
    expect(composed).toBe(`${zeroShadow}, ${zeroShadow}`);
    expect(composed).not.toContain("none");
  });
});
