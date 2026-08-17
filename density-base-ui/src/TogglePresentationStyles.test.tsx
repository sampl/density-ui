import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";

import { Button, ButtonGroup, Toggle, ToggleGroup } from "./index";

const densitySizes = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
] as const;

const controlSizeProperties = [
  "font-size",
  "height",
  "line-height",
  "padding",
] as const;

const controlSizeTokens = [
  "--dn-size-current-font",
  "--dn-size-current-height",
  "--dn-size-current-line",
] as const;

const groupedControlRadiusProperties = [
  "border-radius",
  "border-start-start-radius",
  "border-end-start-radius",
  "border-start-end-radius",
  "border-end-end-radius",
] as const;

const densityThemeCss = readFileSync("../density-css/src/theme.css", "utf8");
const densityInternalCss = readFileSync(
  "../density-css/src/internal.css",
  "utf8",
);

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = [
    densityThemeCss,
    densityInternalCss,
    readFileSync("../density-css/src/presentation-button.css", "utf8"),
    readFileSync("../density-css/src/presentation-button-group.css", "utf8"),
    readFileSync(
      "../density-css/node_modules/modern-normalize/modern-normalize.css",
      "utf8",
    ),
  ].join("\n");
  document.head.append(style);
});

const cssRules = () =>
  Array.from(document.styleSheets).flatMap((styleSheet) =>
    Array.from(styleSheet.cssRules).filter(
      (rule): rule is CSSStyleRule => rule instanceof CSSStyleRule,
    ),
  );

const elementMatches = (element: Element, selectorText: string) => {
  try {
    return element.matches(selectorText);
  } catch {
    return false;
  }
};

const inheritedElements = (element: HTMLElement) => {
  const elements: Element[] = [];
  let current: Element | null = element;

  while (current) {
    elements.unshift(current);
    current = current.parentElement;
  }

  elements.unshift(document.documentElement);
  return elements;
};

const currentControlSizeTokenValues = (element: HTMLElement) => {
  const values = new Map<string, string>();

  for (const inheritedElement of inheritedElements(element)) {
    for (const rule of cssRules()) {
      if (!elementMatches(inheritedElement, rule.selectorText)) {
        continue;
      }

      for (const token of controlSizeTokens) {
        const value = rule.style.getPropertyValue(token);

        if (value !== "") {
          values.set(token, value);
        }
      }
    }
  }

  return Object.fromEntries(values);
};

const matchedControlSizeDeclarations = (element: HTMLElement) => {
  const declarations = new Map<string, string[]>(
    controlSizeProperties.map((property) => [property, []]),
  );

  for (const rule of cssRules()) {
    if (!elementMatches(element, rule.selectorText)) {
      continue;
    }

    for (const property of controlSizeProperties) {
      const value = rule.style.getPropertyValue(property);

      if (value !== "") {
        declarations.get(property)?.push(value);
      }
    }
  }

  return Object.fromEntries(declarations);
};

type Specificity = readonly [number, number, number];

const selectorSpecificity = (selectorText: string): Specificity => {
  const selector = selectorText.replace(/:where\([^)]*\)/g, "");
  const idCount = selector.match(/#[\w-]+/g)?.length ?? 0;
  const classLikeCount =
    (selector.match(/\.[\w-]+/g)?.length ?? 0) +
    (selector.match(/\[[^\]]+\]/g)?.length ?? 0) +
    (selector.match(/:(?!:)[\w-]+(?:\([^)]*\))?/g)?.length ?? 0);
  const typeCount =
    selector
      .replace(/#[\w-]+/g, " ")
      .replace(/\.[\w-]+/g, " ")
      .replace(/\[[^\]]+\]/g, " ")
      .replace(/:{1,2}[\w-]+(?:\([^)]*\))?/g, " ")
      .match(/\b[a-z][\w-]*\b/gi)?.length ?? 0;

  return [idCount, classLikeCount, typeCount];
};

const compareSpecificity = (
  firstSpecificity: Specificity,
  secondSpecificity: Specificity,
) => {
  for (let index = 0; index < firstSpecificity.length; index += 1) {
    const difference = firstSpecificity[index] - secondSpecificity[index];

    if (difference !== 0) {
      return difference;
    }
  }

  return 0;
};

const matchingSelectorSpecificity = (
  element: HTMLElement,
  selectorText: string,
) => {
  const matchingSelectors = selectorText
    .split(",")
    .map((selector) => selector.trim())
    .filter((selector) => elementMatches(element, selector));

  if (matchingSelectors.length === 0) {
    return null;
  }

  return matchingSelectors
    .map(selectorSpecificity)
    .sort(compareSpecificity)
    .at(-1);
};

const winningDeclarations = <Property extends string>(
  element: HTMLElement,
  properties: readonly Property[],
) => {
  const declarations = new Map<
    Property,
    { order: number; specificity: Specificity; value: string }
  >();

  cssRules().forEach((rule, order) => {
    const specificity = matchingSelectorSpecificity(element, rule.selectorText);

    if (!specificity) {
      return;
    }

    for (const property of properties) {
      const value = rule.style.getPropertyValue(property);

      if (value === "") {
        continue;
      }

      const currentDeclaration = declarations.get(property);
      const specificityDifference = currentDeclaration
        ? compareSpecificity(specificity, currentDeclaration.specificity)
        : 1;

      if (
        !currentDeclaration ||
        specificityDifference > 0 ||
        (specificityDifference === 0 && order > currentDeclaration.order)
      ) {
        declarations.set(property, { order, specificity, value });
      }
    }
  });

  return Object.fromEntries(
    Array.from(declarations).map(([property, declaration]) => [
      property,
      declaration.value,
    ]),
  );
};

const winningControlSizeDeclarations = (element: HTMLElement) =>
  winningDeclarations(element, controlSizeProperties);

const winningGroupedControlRadiusDeclarations = (element: HTMLElement) =>
  winningDeclarations(element, groupedControlRadiusProperties);

describe("toggle presentation styles", () => {
  it("separates public size primitives from derived size context", () => {
    expect(densityThemeCss).toContain("--dn-size-md-font: 0.875rem;");
    expect(densityThemeCss).not.toContain("--dn-size-current-font:");
    expect(densityInternalCss).toContain(
      "--dn-size-current-font: var(--dn-size-md-font);",
    );
    expect(densityInternalCss).not.toContain("--dn-size-md-font: 0.875rem;");
  });

  it.each(densitySizes)(
    "inherits %s group sizing like an explicit child toggle size",
    (size) => {
      render(
        <>
          <Toggle pressed={false} size={size} onPressedChange={() => {}}>
            Explicit {size}
          </Toggle>
          <ToggleGroup size={size}>
            <Toggle pressed={false} onPressedChange={() => {}}>
              Inherited {size}
            </Toggle>
          </ToggleGroup>
        </>,
      );

      const explicitToggle = screen.getByRole("button", {
        name: `Explicit ${size}`,
      });
      const inheritedToggle = screen.getByRole("button", {
        name: `Inherited ${size}`,
      });

      expect(inheritedToggle.hasAttribute("data-dn-size")).toBe(false);
      expect(currentControlSizeTokenValues(inheritedToggle)).toEqual(
        currentControlSizeTokenValues(explicitToggle),
      );
      expect(matchedControlSizeDeclarations(inheritedToggle)).toEqual(
        matchedControlSizeDeclarations(explicitToggle),
      );
      expect(winningControlSizeDeclarations(inheritedToggle)).toMatchObject({
        "font-size": "var(--dn-size-current-font)",
        "line-height": "var(--dn-size-current-line)",
      });
    },
  );

  it("allows an explicit child toggle size to override the group size scope", () => {
    render(
      <>
        <Toggle pressed={false} size="lg" onPressedChange={() => {}}>
          Explicit lg
        </Toggle>
        <ToggleGroup size="xs">
          <Toggle pressed={false} size="lg" onPressedChange={() => {}}>
            Override lg
          </Toggle>
        </ToggleGroup>
      </>,
    );

    const explicitToggle = screen.getByRole("button", {
      name: "Explicit lg",
    });
    const overrideToggle = screen.getByRole("button", {
      name: "Override lg",
    });

    expect(overrideToggle.getAttribute("data-dn-size")).toBe("lg");
    expect(currentControlSizeTokenValues(overrideToggle)).toEqual(
      currentControlSizeTokenValues(explicitToggle),
    );
    expect(matchedControlSizeDeclarations(overrideToggle)).toEqual(
      matchedControlSizeDeclarations(explicitToggle),
    );
    expect(winningControlSizeDeclarations(overrideToggle)).toEqual(
      winningControlSizeDeclarations(explicitToggle),
    );
  });

  it.each([
    ["ButtonGroup", "Left button", "Center button", "Right button"],
    ["ToggleGroup", "Left toggle", "Center toggle", "Right toggle"],
  ] as const)(
    "uses shared button group corner radius logic for %s",
    (groupName, firstLabel, centerLabel, lastLabel) => {
      render(
        groupName === "ButtonGroup" ? (
          <ButtonGroup>
            <Button>{firstLabel}</Button>
            <Button>{centerLabel}</Button>
            <Button>{lastLabel}</Button>
          </ButtonGroup>
        ) : (
          <ToggleGroup value={["left"]}>
            <Toggle value="left">{firstLabel}</Toggle>
            <Toggle value="center">{centerLabel}</Toggle>
            <Toggle value="right">{lastLabel}</Toggle>
          </ToggleGroup>
        ),
      );

      const firstControl = screen.getByRole("button", { name: firstLabel });
      const centerControl = screen.getByRole("button", { name: centerLabel });
      const lastControl = screen.getByRole("button", { name: lastLabel });

      expect(winningGroupedControlRadiusDeclarations(firstControl)).toEqual({
        "border-radius": "0",
        "border-start-start-radius": "var(--dn-radius-control)",
        "border-end-start-radius": "var(--dn-radius-control)",
      });
      expect(winningGroupedControlRadiusDeclarations(centerControl)).toEqual({
        "border-radius": "0",
      });
      expect(winningGroupedControlRadiusDeclarations(lastControl)).toEqual({
        "border-radius": "0",
        "border-start-end-radius": "var(--dn-radius-control)",
        "border-end-end-radius": "var(--dn-radius-control)",
      });
    },
  );
});
