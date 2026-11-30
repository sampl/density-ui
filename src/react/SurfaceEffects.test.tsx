import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Input, Popover, PreviewCard, Tabs } from "./index";

const style = document.createElement("style");
beforeAll(() => {
  style.textContent = [
    "src/core/styles/internal.css",
    "src/core/styles/effects.css",
    "src/react/shared/InputFrame.css",
    "src/react/components/Tabs/Tabs.css",
    "src/react/components/Popover/Popover.css",
    "src/react/components/PreviewCard/PreviewCard.css",
  ]
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");
  document.head.append(style);
});
afterAll(() => style.remove());

function declarations(element: Element) {
  const values: Record<string, string> = {};
  for (const rule of Array.from(style.sheet!.cssRules)) {
    if (!(rule instanceof CSSStyleRule)) continue;
    if (!element.matches(rule.selectorText)) continue;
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

describe("dimensional component surfaces", () => {
  it("paints an adorned field on its frame and forwards focus and disabled effects", () => {
    const { rerender } = render(
      <Input aria-label="Amount" childrenStart="$" />,
    );
    const input = screen.getByRole("textbox", { name: "Amount" });
    const frame = input.parentElement!;
    expect(frame.hasAttribute("data-dn-typable")).toBe(true);
    expect(input.hasAttribute("data-dn-typable")).toBe(false);
    expect(declarations(input)["box-shadow"]).toBeUndefined();
    input.focus();
    expect(declarations(frame)["--dn-effect-background-image"]).toBe(
      "var(--dn-background-image-typable-focus, none)",
    );
    rerender(<Input aria-label="Amount" childrenStart="$" disabled />);
    expect(declarations(frame)["--dn-effect-shadow-edge"]).toBe(
      "var(--dn-shadow-typable-disabled-edge, 0 0 0 0 transparent)",
    );
  });

  it.each(["outline", "ghost"] as const)(
    "keeps an adorned %s field undecorated when focused or disabled",
    (appearance) => {
      const { rerender } = render(
        <Input aria-label="Amount" childrenStart="$" appearance={appearance} />,
      );
      const input = screen.getByRole("textbox", { name: "Amount" });
      input.focus();
      const frame = input.parentElement!;
      expect(declarations(frame)["--dn-effect-background-image"]).toBe("none");
      rerender(
        <Input
          aria-label="Amount"
          childrenStart="$"
          appearance={appearance}
          disabled
        />,
      );
      expect(declarations(frame)["--dn-effect-shadow-edge"]).toBe(
        "0 0 0 0 transparent",
      );
    },
  );

  it("paints selected well-tab effects once on the moving indicator", () => {
    render(
      <Tabs
        appearance="filled"
        tabStyle="well"
        value="one"
        items={[
          { id: "one", label: "One" },
          { id: "two", label: "Two", dismissable: true },
        ]}
      />,
    );
    const indicator = within(screen.getByRole("tablist")).getByRole(
      "presentation",
      { hidden: true },
    );
    expect(indicator.hasAttribute("data-selected")).toBe(true);
    expect(declarations(indicator)["background-image"]).toBe(
      "var(--dn-effect-background-image, none)",
    );
    const tab = screen.getByRole("tab", { name: "One" });
    expect(declarations(tab)["--dn-effect-shadow-edge"]).toBe(
      "0 0 0 0 transparent",
    );
    expect(declarations(tab)["--dn-effect-shadow-elevation"]).toBe(
      "0 0 0 0 transparent",
    );
  });

  it.each([
    { Overlay: Popover, name: "Popover", className: "popover" },
    { Overlay: PreviewCard, name: "PreviewCard", className: "preview-card" },
  ])(
    "lets explicit depth own the $name background and arrow",
    ({ Overlay, className }) => {
      render(
        <Overlay open depth={-2} trigger={<button>Details</button>}>
          Popup content
        </Overlay>,
      );
      const popup = screen
        .getByText("Popup content")
        .closest(`.dn-base-ui-${className}-popup`)!;
      expect(declarations(popup)["background"]).toBe(
        "var(--dn-color-depth-current)",
      );
      expect(declarations(popup)["background-image"]).toBe(
        "var(--dn-effect-background-image, none)",
      );
      expect(
        declarations(popup.querySelector(`.dn-base-ui-${className}-arrow`)!)
          .fill,
      ).toBe("var(--dn-color-depth-current)");
    },
  );
});
