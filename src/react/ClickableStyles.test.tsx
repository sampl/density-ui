import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { Badge, Button, Close, Text, Toggle, ToggleGroup, View } from "./index";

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

const densityThemeCss = ["light", "dark"]
  .map((mode) =>
    readFileSync(`src/theme/themes/density-modern-${mode}.css`, "utf8"),
  )
  .join("\n");
const densityInternalCss = readFileSync("src/core/styles/internal.css", "utf8");
const densityEmphasisCss = readFileSync("src/core/styles/emphasis.css", "utf8");

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = [
    densityThemeCss,
    densityInternalCss,
    densityEmphasisCss,
    readFileSync("src/core/styles/clickable.css", "utf8"),
    readFileSync("src/react/components/Close/Close.css", "utf8"),
    readFileSync("node_modules/modern-normalize/modern-normalize.css", "utf8"),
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

type Specificity = readonly [number, number, number];

const selectorSpecificity = (selectorText: string): Specificity => {
  // :where contributes no specificity, including nested functional selectors.
  let selector = "";
  for (let index = 0; index < selectorText.length; index += 1) {
    if (!selectorText.startsWith(":where(", index)) {
      selector += selectorText[index];
      continue;
    }

    let depth = 1;
    index += ":where(".length;
    while (index < selectorText.length && depth > 0) {
      if (selectorText[index] === "(") depth += 1;
      if (selectorText[index] === ")") depth -= 1;
      index += 1;
    }
    index -= 1;
  }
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

const splitSelectorList = (selectorText: string) => {
  const selectors: string[] = [];
  let parenthesisDepth = 0;
  let selectorStart = 0;

  for (let index = 0; index < selectorText.length; index += 1) {
    const character = selectorText[index];

    if (character === "(") {
      parenthesisDepth += 1;
    } else if (character === ")") {
      parenthesisDepth -= 1;
    } else if (character === "," && parenthesisDepth === 0) {
      selectors.push(selectorText.slice(selectorStart, index).trim());
      selectorStart = index + 1;
    }
  }

  selectors.push(selectorText.slice(selectorStart).trim());
  return selectors;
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

type InteractionState = "hover" | "active" | "focus-visible";
type Interaction = InteractionState | readonly InteractionState[];

const matchingSelectorSpecificity = (
  element: HTMLElement,
  selectorText: string,
  interaction?: Interaction,
) => {
  const matchingSelectors = splitSelectorList(selectorText)
    .map((selector) => selector.trim())
    .filter((selector) => {
      // jsdom has no browser pointer/keyboard state machine. Match the real CSS
      // against an explicit state while retaining its original specificity.
      const stateSelector = interaction
        ? selector.replace(/:(hover|active|focus-visible)\b/g, (_, state) =>
            (typeof interaction === "string"
              ? [interaction]
              : interaction
            ).includes(state)
              ? ":is(*)"
              : ":not(*)",
          )
        : selector;
      return elementMatches(element, stateSelector);
    });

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
  interaction?: Interaction,
) => {
  const declarations = new Map<
    Property,
    { order: number; specificity: Specificity; value: string }
  >();

  cssRules().forEach((rule, order) => {
    const specificity = matchingSelectorSpecificity(
      element,
      rule.selectorText,
      interaction,
    );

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

const inheritedNativeDeclarations = <Property extends string>(
  element: HTMLElement,
  properties: readonly Property[],
) => {
  const declarations = new Map<Property, string>();

  for (const inheritedElement of inheritedElements(element)) {
    const inheritedDeclarations = winningDeclarations(
      inheritedElement as HTMLElement,
      properties,
    );

    for (const property of properties) {
      const value = inheritedDeclarations[property];

      if (value !== undefined) {
        declarations.set(property, value);
      }
    }
  }

  return Object.fromEntries(declarations);
};

describe("foreground context", () => {
  const style = document.createElement("style");
  const properties = [
    "--dn-color-text-current",
    "--dn-color-text-step-down",
  ] as const;

  beforeAll(() => {
    style.textContent = densityEmphasisCss;
    document.head.append(style);
  });

  afterAll(() => style.remove());

  it("starts with primary text and secondary supporting text", () => {
    render(<span>Default foreground</span>);

    expect(
      inheritedNativeDeclarations(
        screen.getByText("Default foreground"),
        properties,
      ),
    ).toEqual({
      "--dn-color-text-current": "var(--dn-color-text)",
      "--dn-color-text-step-down": "var(--dn-color-text-secondary)",
    });
  });

  it.each([
    ["primary", "text", "text-secondary"],
    ["secondary", "text-secondary", "text-tertiary"],
    ["tertiary", "text-tertiary", "text-tertiary"],
  ])(
    "inherits %s foreground and clamps its supporting shade",
    (emphasis, current, supporting) => {
      render(
        <div data-dn-emphasis={emphasis}>
          <span>Inherited foreground</span>
        </div>,
      );

      const text = screen.getByText("Inherited foreground");
      expect(winningDeclarations(text, properties)).toEqual({});
      expect(inheritedNativeDeclarations(text, properties)).toEqual({
        "--dn-color-text-current": `var(--dn-color-${current})`,
        "--dn-color-text-step-down": `var(--dn-color-${supporting})`,
      });
    },
  );

  it("resets an inherited tertiary context when a depth restores primary text", () => {
    render(
      <div data-dn-emphasis="tertiary">
        <div data-dn-depth="-2">
          <span>Surface foreground</span>
        </div>
      </div>,
    );

    expect(
      inheritedNativeDeclarations(screen.getByText("Surface foreground"), [
        ...properties,
        "color",
      ]),
    ).toEqual({
      color: "var(--dn-color-text)",
      "--dn-color-text-current": "var(--dn-color-text)",
      "--dn-color-text-step-down": "var(--dn-color-text-secondary)",
    });
  });

  it("lets explicit emphasis replace the foreground restored by depth on the same element", () => {
    render(
      <div data-dn-depth="-2" data-dn-emphasis="secondary">
        <span>Explicit surface foreground</span>
      </div>,
    );

    expect(
      inheritedNativeDeclarations(
        screen.getByText("Explicit surface foreground"),
        [...properties, "color"],
      ),
    ).toEqual({
      color: "var(--dn-color-text-secondary)",
      "--dn-color-text-current": "var(--dn-color-text-secondary)",
      "--dn-color-text-step-down": "var(--dn-color-text-tertiary)",
    });
  });

  it("keeps the appearance local while resolving the nearest emphasis scope", () => {
    render(
      <View emphasis="primary">
        <Button appearance="filled">Strong fill</Button>
        <View emphasis="tertiary">
          <Toggle appearance="filled">Quiet fill</Toggle>
          <Toggle appearance="outline" emphasis="primary">
            Strong outline
          </Toggle>
          <Text>Quiet text</Text>
        </View>
      </View>,
    );

    const strongFill = screen.getByRole("button", { name: "Strong fill" });
    const quietFill = screen.getByRole("button", { name: "Quiet fill" });
    const outline = screen.getByRole("button", { name: "Strong outline" });
    const strength = "--dn-emphasis-primary-strength";
    const background = "--dn-clickable-normal-background";
    expect(strongFill.getAttribute("data-dn-appearance")).toBe("filled");
    expect(strongFill.getAttribute("data-dn-emphasis")).toBeNull();
    expect(quietFill.getAttribute("data-dn-emphasis")).toBeNull();
    expect(outline.getAttribute("data-dn-appearance")).toBe("outline");
    expect(outline.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(
      screen.getByText("Quiet text").getAttribute("data-dn-emphasis"),
    ).toBeNull();
    expect(inheritedNativeDeclarations(strongFill, [strength])[strength]).toBe(
      "100%",
    );
    expect(inheritedNativeDeclarations(quietFill, [strength])[strength]).toBe(
      "0%",
    );
    expect(inheritedNativeDeclarations(outline, [strength])[strength]).toBe(
      "100%",
    );
    expect(winningDeclarations(outline, [background])[background]).toContain(
      "--dn-color-clickable-outline-normal-background",
    );
  });

  it("uses named hues for filled controls and outline badges inside a status scope", () => {
    render(
      <div data-dn-color="success">
        <Button color="blue" emphasis="primary">
          Publish
        </Button>
        <Badge appearance="outline" color="purple">
          Planning
        </Badge>
      </div>,
    );

    const button = screen.getByRole("button", { name: "Publish" });
    const badge = screen.getByText("Planning");
    const hue = "--dn-color-current-hue";
    const primaryFill =
      "--dn-color-current-clickable-primary-normal-background";
    const outlineText =
      "--dn-color-current-clickable-outline-normal-foreground";
    expect(button.getAttribute("data-dn-color")).toBe("blue");
    expect(badge.getAttribute("data-dn-color")).toBe("purple");
    const buttonDeclarations = winningDeclarations(button, [hue, primaryFill]);
    const badgeDeclarations = winningDeclarations(badge, [hue, outlineText]);
    expect(buttonDeclarations[hue]).toBe("var(--dn-color-blue)");
    expect(buttonDeclarations[primaryFill]).toContain("--dn-color-current-hue");
    expect(badgeDeclarations[hue]).toBe("var(--dn-color-purple)");
    expect(badgeDeclarations[outlineText]).toContain(
      "--dn-color-current-foreground",
    );
  });

  it("keeps ghost controls neutral and preserves semantic ghost rows", () => {
    render(
      <div data-dn-color="success">
        <Button
          appearance="ghost"
          emphasis="tertiary"
          color="destructive"
          disabled
        >
          Quiet destructive
        </Button>
        <Toggle appearance="ghost" emphasis="primary">
          Neutral toggle
        </Toggle>
        <div
          data-dn-clickable="semantic-ghost"
          data-dn-appearance="ghost"
          data-dn-color="destructive"
        >
          Semantic row
        </div>
      </div>,
    );

    const ghost = screen.getByRole("button", { name: "Quiet destructive" });
    const toggle = screen.getByRole("button", { name: "Neutral toggle" });
    const semanticRow = screen.getByText("Semantic row");
    const disabledBackground = "--dn-clickable-disabled-background";
    const hoverBackground = "--dn-clickable-hover-background";
    expect(
      winningDeclarations(ghost, [disabledBackground])[disabledBackground],
    ).toContain("--dn-color-clickable-ghost-disabled-background");
    expect(
      winningDeclarations(toggle, [hoverBackground])[hoverBackground],
    ).toContain("--dn-color-clickable-ghost-hover-background");
    expect(
      winningDeclarations(semanticRow, [hoverBackground])[hoverBackground],
    ).toContain("--dn-color-current-clickable-ghost-hover-background");
  });

  it("uses the default fill for bare tertiary and allows an explicit ghost", () => {
    render(
      <>
        <Button emphasis="tertiary">Quiet default</Button>
        <Button appearance="ghost" emphasis="tertiary">
          Quiet ghost
        </Button>
      </>,
    );

    const quiet = screen.getByRole("button", { name: "Quiet default" });
    const ghost = screen.getByRole("button", { name: "Quiet ghost" });
    const background = "--dn-clickable-normal-background";
    expect(winningDeclarations(quiet, [background])[background]).toContain(
      "--dn-color-clickable-secondary-normal-background",
    );
    expect(winningDeclarations(ghost, [background])[background]).toContain(
      "--dn-color-clickable-ghost-normal-background",
    );
  });

  it("ignores all nested :where arguments when calculating specificity", () => {
    expect(
      selectorSpecificity(
        ":where([data-dn-clickable]:not([data-dn-typable]):disabled)",
      ),
    ).toEqual([0, 0, 0]);
    expect(
      selectorSpecificity(
        ":where([data-dn-clickable]:not([data-dn-typable])):hover",
      ),
    ).toEqual([0, 1, 0]);
  });

  it.each([
    ["filled", "primary"],
    ["filled", "secondary"],
    ["outline", "primary"],
    ["ghost", "primary"],
    ["ghost", "secondary"],
    ["ghost", "tertiary"],
  ] as const)(
    "keeps disabled %s %s controls unchanged through interactive states",
    (appearance, emphasis) => {
      render(
        <>
          <Button disabled appearance={appearance} emphasis={emphasis}>
            Disabled native
          </Button>
          <Button
            disabled
            nativeButton={false}
            render={<a href="#docs" />}
            appearance={appearance}
            emphasis={emphasis}
          >
            Disabled link
          </Button>
          <Button
            disabled
            selected
            color="destructive"
            appearance={appearance}
            emphasis={emphasis}
          >
            Disabled selected
          </Button>
          <Button
            disabled
            data-pressed=""
            appearance={appearance}
            emphasis={emphasis}
          >
            Disabled pressed
          </Button>
          <Button appearance={appearance} emphasis={emphasis}>
            Enabled control
          </Button>
          <Button selected appearance={appearance} emphasis={emphasis}>
            Enabled selected
          </Button>
        </>,
      );
      const properties = [
        "--dn-clickable-background",
        "--dn-clickable-border",
        "--dn-clickable-foreground",
      ] as const;
      for (const name of [
        "Disabled native",
        "Disabled link",
        "Disabled selected",
        "Disabled pressed",
      ]) {
        const control = screen.getByRole("button", { name });
        const resting = winningDeclarations(control, properties);
        expect(resting["--dn-clickable-background"]).toContain(
          "--dn-clickable-disabled-background",
        );
        for (const state of ["hover", "active", "focus-visible"] as const) {
          expect(winningDeclarations(control, properties, state)).toEqual(
            resting,
          );
          expect(winningDeclarations(control, ["cursor"], state)).toEqual({
            cursor: "not-allowed",
          });
        }
      }
      for (const name of ["Enabled control", "Enabled selected"]) {
        const enabled = screen.getByRole("button", { name });
        const resting = winningDeclarations(enabled, properties);
        for (const state of ["hover", "active", "focus-visible"] as const) {
          expect(winningDeclarations(enabled, properties, state)).not.toEqual(
            resting,
          );
          expect(winningDeclarations(enabled, ["cursor"], state)).toEqual({
            cursor: "pointer",
          });
        }
      }
    },
  );

  it.each(["secondary", "tertiary"] as const)(
    "keeps %s close actions transparent and brightens only enabled interactions",
    (emphasis) => {
      render(
        <>
          <Close
            aria-label="Enabled close"
            appearance="ghost"
            emphasis={emphasis}
          />
          <Close
            aria-label="Disabled close"
            disabled
            appearance="ghost"
            emphasis={emphasis}
          />
          <Button appearance="ghost" emphasis={emphasis}>
            Regular button
          </Button>
        </>,
      );
      const enabled = screen.getByRole("button", { name: "Enabled close" });
      const disabled = screen.getByRole("button", { name: "Disabled close" });
      const properties = ["background", "border-color", "opacity"] as const;
      expect(winningDeclarations(enabled, properties)).toEqual({
        background: "transparent",
        "border-color": "transparent",
        opacity: "0.8",
      });
      for (const state of ["hover", "focus-visible", "active"] as const) {
        expect(winningDeclarations(enabled, properties, state)).toEqual({
          background: "transparent",
          "border-color": "transparent",
          opacity: state === "active" ? "0.8" : "1",
        });
        expect(winningDeclarations(disabled, properties, state)).toEqual({
          background: "transparent",
          "border-color": "transparent",
        });
      }
      expect(
        winningDeclarations(enabled, ["outline"], "focus-visible"),
      ).toEqual({ outline: "1px solid var(--dn-color-focus)" });
      expect(
        winningDeclarations(
          screen.getByRole("button", { name: "Regular button" }),
          ["background", "opacity"],
          "hover",
        ),
      ).toEqual({ background: "var(--dn-clickable-background)" });
    },
  );

  it("preserves selected active colors during simultaneous enabled interactions", () => {
    render(
      <>
        <Button selected>Selected enabled</Button>
        <Button selected disabled>
          Selected disabled
        </Button>
      </>,
    );
    const properties = [
      "--dn-clickable-background",
      "--dn-clickable-border",
      "--dn-clickable-foreground",
    ] as const;
    const enabled = screen.getByRole("button", { name: "Selected enabled" });
    const disabled = screen.getByRole("button", { name: "Selected disabled" });
    const active = winningDeclarations(enabled, properties, "active");
    expect(active["--dn-clickable-background"]).toContain(
      "--dn-clickable-selected-active-background",
    );
    for (const states of [
      ["hover", "active"],
      ["focus-visible", "active"],
    ] as const) {
      expect(winningDeclarations(enabled, properties, states)).toEqual(active);
      expect(winningDeclarations(disabled, properties, states)).toEqual(
        winningDeclarations(disabled, properties),
      );
    }
  });

  it("retains a keyboard focus indicator on focusable disabled buttons", () => {
    render(
      <Button disabled focusableWhenDisabled>
        Focusable disabled
      </Button>,
    );
    const control = screen.getByRole("button", { name: "Focusable disabled" });
    control.focus();
    expect(document.activeElement).toBe(control);
    expect(
      winningDeclarations(
        control,
        ["outline", "outline-offset"],
        "focus-visible",
      ),
    ).toEqual({
      outline: "1px solid var(--dn-color-focus)",
      "outline-offset": "-1px",
    });
  });

  it("covers an outlined button's resting border with an inset focus edge", () => {
    render(<Button appearance="outline">Outlined action</Button>);
    const control = screen.getByRole("button", { name: "Outlined action" });
    expect(
      winningDeclarations(
        control,
        ["border", "border-color", "outline", "outline-offset"],
        "focus-visible",
      ),
    ).toEqual({
      border: "1px solid var(--dn-clickable-border)",
      "border-color": "transparent",
      outline: "1px solid var(--dn-color-focus)",
      "outline-offset": "-1px",
    });
  });

  it("switches focus edges immediately while retaining other transitions", () => {
    render(<Button appearance="outline">Immediate focus</Button>);
    const control = screen.getByRole("button", { name: "Immediate focus" });
    const { transition } = winningDeclarations(control, ["transition"]);
    expect(transition).not.toContain("border-color");
    expect(transition).not.toContain("outline-color");
    expect(transition).toContain("background-color 120ms ease");
    expect(transition).toMatch(/(?:^|,)\s*color 120ms ease/);
    expect(transition).toContain("var(--dn-reveal-transition, opacity 0s)");
  });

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
          <ToggleGroup
            size={size}
            value={[]}
            items={[{ value: "inherited", label: `Inherited ${size}` }]}
          />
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
    },
  );

  it("allows an explicit group size to override an ancestor size scope", () => {
    render(
      <>
        <Toggle pressed={false} size="lg" onPressedChange={() => {}}>
          Explicit lg
        </Toggle>
        <div data-dn-size="xs">
          <ToggleGroup
            size="lg"
            value={[]}
            items={[{ value: "override", label: "Override lg" }]}
          />
        </div>
      </>,
    );

    const explicitToggle = screen.getByRole("button", {
      name: "Explicit lg",
    });
    const overrideToggle = screen.getByRole("button", {
      name: "Override lg",
    });

    expect(
      overrideToggle.closest("[data-dn-size]")?.getAttribute("data-dn-size"),
    ).toBe("lg");
    expect(currentControlSizeTokenValues(overrideToggle)).toEqual(
      currentControlSizeTokenValues(explicitToggle),
    );
    expect(winningControlSizeDeclarations(overrideToggle)).toEqual(
      winningControlSizeDeclarations(explicitToggle),
    );
  });

  it("inherits native typography from size and font-family scopes", () => {
    render(
      <div data-dn-font-family="mono" data-dn-size="lg">
        <span>Raw inherited text</span>
      </div>,
    );

    const rawText = screen.getByText("Raw inherited text");
    const typographyProperties = [
      "font-family",
      "font-size",
      "line-height",
    ] as const;

    expect(winningDeclarations(rawText, typographyProperties)).toEqual({});
    expect(inheritedNativeDeclarations(rawText, typographyProperties)).toEqual({
      "font-family": "var(--dn-font-family-mono)",
      "font-size": "var(--dn-size-current-font)",
      "line-height": "var(--dn-size-current-line)",
    });
    expect(currentControlSizeTokenValues(rawText)).toMatchObject({
      "--dn-size-current-font": "var(--dn-size-lg-font)",
      "--dn-size-current-line": "var(--dn-size-lg-line)",
    });
  });

  it("uses a nested typography scope in preference to its ancestor", () => {
    render(
      <div data-dn-size="lg">
        <div data-dn-font-family="default" data-dn-size="sm">
          <span>Nested raw text</span>
        </div>
      </div>,
    );

    const rawText = screen.getByText("Nested raw text");

    expect(currentControlSizeTokenValues(rawText)).toMatchObject({
      "--dn-size-current-font": "var(--dn-size-sm-font)",
      "--dn-size-current-line": "var(--dn-size-sm-line)",
    });
    expect(inheritedNativeDeclarations(rawText, ["font-family"])).toEqual({
      "font-family": "var(--dn-font-family)",
    });
  });

  it("inherits normal depth color for status labels and currentColor icons", () => {
    const emphasisStyle = document.createElement("style");
    emphasisStyle.textContent = densityEmphasisCss;
    document.head.append(emphasisStyle);

    try {
      render(
        <div data-dn-depth="0">
          <Text>Footer status</Text>
          <svg aria-label="Footer status icon">
            <path stroke="currentColor" />
          </svg>
        </div>,
      );

      const label = screen.getByText("Footer status");
      const icon = screen.getByLabelText("Footer status icon");
      const colorProperties = ["color"] as const;

      expect(label.hasAttribute("data-dn-emphasis")).toBe(false);
      expect(winningDeclarations(label, colorProperties)).toEqual({});
      expect(winningDeclarations(icon, colorProperties)).toEqual({});
      expect(inheritedNativeDeclarations(label, colorProperties)).toEqual({
        color: "var(--dn-color-text)",
      });
      expect(inheritedNativeDeclarations(icon, colorProperties)).toEqual({
        color: "var(--dn-color-text)",
      });
      expect(icon.querySelector("path")?.getAttribute("stroke")).toBe(
        "currentColor",
      );
    } finally {
      emphasisStyle.remove();
    }
  });

  it("keeps explicit secondary and tertiary emphasis as local color overrides", () => {
    const emphasisStyle = document.createElement("style");
    emphasisStyle.textContent = densityEmphasisCss;
    document.head.append(emphasisStyle);

    try {
      render(
        <div data-dn-depth="0">
          <Text emphasis="secondary">Secondary status</Text>
          <Text emphasis="tertiary">Tertiary status</Text>
        </div>,
      );

      const secondaryStatus = screen.getByText("Secondary status");
      const tertiaryStatus = screen.getByText("Tertiary status");
      const colorProperties = ["color"] as const;

      expect(winningDeclarations(secondaryStatus, colorProperties)).toEqual({
        color: "var(--dn-color-text-secondary)",
      });
      expect(winningDeclarations(tertiaryStatus, colorProperties)).toEqual({
        color: "var(--dn-color-text-tertiary)",
      });
    } finally {
      emphasisStyle.remove();
    }
  });

  it("inherits color for plain links inside Density scopes and allows custom colors", () => {
    const customStyle = document.createElement("style");
    customStyle.textContent = ".custom-link { color: rebeccapurple; }";
    document.head.prepend(customStyle);

    try {
      render(
        <>
          <a href="#outside">Outside Density</a>
          <div data-dn-theme="density-modern-light">
            <a href="#theme">Themed link</a>
          </div>
          <div data-dn-theme="density-modern-dark">
            <a href="#mode">Dark mode link</a>
            <a className="custom-link" href="#custom">
              Custom link
            </a>
          </div>
          <div data-dn-depth="0">
            <a href="#depth">Surface link</a>
          </div>
        </>,
      );

      const color = ["color"] as const;
      const link = (name: string) => screen.getByRole("link", { name });

      expect(winningDeclarations(link("Outside Density"), color)).toEqual({});
      for (const name of ["Themed link", "Dark mode link", "Surface link"]) {
        expect(winningDeclarations(link(name), color)).toEqual({
          color: "inherit",
        });
      }
      expect(winningDeclarations(link("Custom link"), color)).toEqual({
        color: "rebeccapurple",
      });
    } finally {
      customStyle.remove();
    }
  });

  it.each([undefined, "filled"] as const)(
    "keeps %s filled borders transparent without changing geometry or focus",
    (appearance) => {
      render(
        <>
          {(["primary", "secondary", "tertiary"] as const).map((emphasis) => (
            <Button
              key={emphasis}
              appearance={appearance}
              emphasis={emphasis}
              color="destructive"
            >
              {emphasis}
            </Button>
          ))}
          <button type="button" data-dn-clickable="">
            Native default fill
          </button>
          <Button appearance={appearance} disabled>
            Disabled fill
          </Button>
          <Button appearance={appearance} selected>
            Selected fill
          </Button>
          <Button appearance={appearance} data-pressed="">
            Pressed fill
          </Button>
          <Button appearance="outline">Outline control</Button>
        </>,
      );
      for (const control of screen.getAllByRole("button")) {
        if (control.textContent === "Outline control") continue;
        for (const state of [
          undefined,
          "hover",
          "active",
          "focus-visible",
        ] as const) {
          expect(
            winningDeclarations(control, ["border", "border-color"], state),
          ).toEqual({
            border: "1px solid var(--dn-clickable-border)",
            "border-color": "transparent",
          });
        }
        expect(
          winningDeclarations(control, ["outline"], "focus-visible")["outline"],
        ).toBe("1px solid var(--dn-color-focus)");
      }
      expect(
        winningDeclarations(
          screen.getByRole("button", { name: "Outline control" }),
          ["border-color"],
        )["border-color"],
      ).toBeUndefined();
    },
  );

  it("keeps clickable anchor colors ahead of a later generic anchor reset", () => {
    const reset = document.createElement("style");
    reset.textContent =
      "a { background: transparent; border: 0; color: inherit; }";
    document.head.append(reset);

    try {
      render(
        <div data-dn-depth="0">
          <button data-dn-clickable="" data-dn-emphasis="primary" type="button">
            Button
          </button>
          <a data-dn-clickable="" data-dn-emphasis="primary" href="#anchor">
            Anchor
          </a>
        </div>,
      );

      const button = screen.getByRole("button", { name: "Button" });
      const anchor = screen.getByRole("link", { name: "Anchor" });
      const interactionProperties = ["background", "border", "color"] as const;

      expect(winningDeclarations(anchor, interactionProperties)).toEqual(
        winningDeclarations(button, interactionProperties),
      );
      expect(winningDeclarations(anchor, interactionProperties)).toEqual({
        background: "var(--dn-clickable-background)",
        border: "1px solid var(--dn-clickable-border)",
        color: "var(--dn-clickable-foreground)",
      });
    } finally {
      reset.remove();
    }
  });
});
