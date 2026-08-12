import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, Textarea } from "./index";

const darkFilledTreatmentCases = [
  ["primary", "input", "Dark primary input"],
  ["secondary", "input", "Dark secondary input"],
  ["primary", "textarea", "Dark primary textarea"],
  ["secondary", "textarea", "Dark secondary textarea"],
] as const;

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    "../density-css/src/presentation-input.css",
    "utf8",
  );
  document.head.append(style);
});

const transparentBorderDeclarationMatches = (element: HTMLElement) =>
  Array.from(document.styleSheets).some((styleSheet) =>
    Array.from(styleSheet.cssRules).some((rule) => {
      if (!(rule instanceof CSSStyleRule)) {
        return false;
      }

      return (
        element.matches(rule.selectorText) &&
        rule.style.getPropertyValue("--dn-emphasis-input-border") ===
          "transparent"
      );
    }),
  );

const filledBackgroundDeclarationMatches = (element: HTMLElement) =>
  Array.from(document.styleSheets).some((styleSheet) =>
    Array.from(styleSheet.cssRules).some((rule) => {
      if (!(rule instanceof CSSStyleRule)) {
        return false;
      }

      return (
        element.matches(rule.selectorText) &&
        rule.style.getPropertyValue("--dn-emphasis-input-background") ===
          "var(--dn-color-surface-hover)"
      );
    }),
  );

describe("input presentation styles", () => {
  it.each(darkFilledTreatmentCases)(
    "uses the dark filled %s treatment when color mode is on an ancestor for %s",
    (emphasis, controlName, label) => {
      render(
        <div data-density-color-mode="dark">
          {controlName === "input" ? (
            <Input
              aria-label={label}
              emphasis={emphasis}
              value=""
              onChange={() => {}}
            />
          ) : (
            <Textarea
              aria-label={label}
              emphasis={emphasis}
              value=""
              onChange={() => {}}
            />
          )}
        </div>,
      );

      const control = screen.getByRole("textbox", { name: label });

      expect(filledBackgroundDeclarationMatches(control)).toBe(true);
      expect(transparentBorderDeclarationMatches(control)).toBe(true);
    },
  );

  it.each(darkFilledTreatmentCases)(
    "uses the dark filled %s treatment when color mode is on the control for %s",
    (emphasis, controlName, label) => {
      render(
        controlName === "input" ? (
          <Input
            aria-label={label}
            data-density-color-mode="dark"
            emphasis={emphasis}
            value=""
            onChange={() => {}}
          />
        ) : (
          <Textarea
            aria-label={label}
            data-density-color-mode="dark"
            emphasis={emphasis}
            value=""
            onChange={() => {}}
          />
        ),
      );

      const control = screen.getByRole("textbox", { name: label });

      expect(filledBackgroundDeclarationMatches(control)).toBe(true);
      expect(transparentBorderDeclarationMatches(control)).toBe(true);
    },
  );
});
