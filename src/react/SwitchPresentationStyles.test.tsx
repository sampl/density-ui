import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Switch } from "./index";

const switchStyle = document.createElement("style");

beforeAll(() => {
  switchStyle.textContent = readFileSync(
    resolve("src/react/components/Switch/Switch.css"),
    "utf8",
  );
  document.head.append(switchStyle);
});

afterAll(() => {
  switchStyle.remove();
});

type Specificity = readonly [number, number, number];

function selectorSpecificity(selector: string): Specificity {
  return [
    (selector.match(/#[\w-]+/g) ?? []).length,
    (selector.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g) ?? []).length,
    0,
  ];
}

function compareSpecificity(
  firstSpecificity: Specificity,
  secondSpecificity: Specificity,
): number {
  for (let index = 0; index < firstSpecificity.length; index += 1) {
    const difference = firstSpecificity[index] - secondSpecificity[index];

    if (difference !== 0) {
      return difference;
    }
  }

  return 0;
}

function winningBorderColor(element: Element): string | null {
  const cssRules = Array.from(switchStyle.sheet?.cssRules ?? []);
  let winningSpecificity: Specificity | null = null;
  let borderColor: string | null = null;

  for (const cssRule of cssRules) {
    if (!(cssRule instanceof CSSStyleRule)) {
      continue;
    }

    const matchingSpecificities = cssRule.selectorText
      .split(",")
      .filter((selector) => element.matches(selector))
      .map(selectorSpecificity);
    const declaration = cssRule.style.getPropertyValue("border-color");

    if (matchingSpecificities.length === 0 || declaration.length === 0) {
      continue;
    }

    const ruleSpecificity = matchingSpecificities.reduce(
      (mostSpecific, specificity) =>
        compareSpecificity(specificity, mostSpecific) > 0
          ? specificity
          : mostSpecific,
    );

    if (
      winningSpecificity === null ||
      compareSpecificity(ruleSpecificity, winningSpecificity) >= 0
    ) {
      winningSpecificity = ruleSpecificity;
      borderColor = declaration;
    }
  }

  return borderColor;
}

describe("Switch presentation styles", () => {
  it("keeps the checked default track borderless", () => {
    render(<Switch checked aria-label="Default Switch" />);

    const switchControl = screen.getByRole("switch", {
      name: "Default Switch",
    });
    const switchTrack = switchControl.querySelector(".dn-base-ui-switch-track");

    expect(switchControl.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(switchTrack).not.toBeNull();
    expect(winningBorderColor(switchTrack!)).toBe("transparent");
  });

  it("keeps the checked outline track bordered", () => {
    render(
      <Switch
        checked
        aria-label="Outline Switch"
        appearance="outline"
        emphasis="primary"
      />,
    );

    const switchTrack = screen
      .getByRole("switch", { name: "Outline Switch" })
      .querySelector(".dn-base-ui-switch-track");

    expect(switchTrack).not.toBeNull();
    expect(winningBorderColor(switchTrack!)).toBe("var(--dn-color-accent)");
  });
});
