import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CheckboxCards, RadioCards } from "../index";

describe.each(["checkbox", "radio"] as const)(
  "%s card selection border",
  (role) => {
    it.each([
      ["light", undefined, "#f3f4f6", "rgb(243, 244, 246)", "#ffffff"],
      ["light", 1, "#f3f4f6", "rgb(243, 244, 246)", "#ffffff"],
      ["dark", undefined, "#343a41", "rgb(52, 58, 65)", "#24282d"],
      ["dark", 1, "#343a41", "rgb(52, 58, 65)", "#24282d"],
    ] as const)(
      "uses the %s item fill for selected cards at depth %s",
      (_, depth, fill, expected, surface) => {
        const items = [
          { value: "selected", title: "Selected" },
          { value: "unselected", title: "Unselected" },
          { value: "disabled", title: "Disabled", disabled: true },
        ];
        const { rerender } = render(
          role === "checkbox" ? (
            <CheckboxCards
              items={items}
              value={["selected", "disabled"]}
              depth={depth}
            />
          ) : (
            <RadioCards items={items} value="selected" depth={depth} />
          ),
        );
        const style = document.createElement("style");
        // Resolve the palette inputs because JSDOM does not compute CSS variables.
        style.textContent =
          `:where([data-dn-depth="1"]) { background-color: ${surface}; }` +
          readFileSync("src/react/shared/choiceCard.css", "utf8")
            .replaceAll("var(--dn-color-item)", fill)
            .replaceAll("var(--dn-color-surface)", surface)
            .replaceAll(
              "var(--dn-color-surface-selected-translucent)",
              "rgba(0, 100, 255, 0.14)",
            );
        document.head.append(style);
        try {
          const selected = screen.getByRole(role, { name: "Selected" });
          const unselected = screen.getByRole(role, { name: "Unselected" });
          const disabled = screen.getByRole(role, { name: "Disabled" });
          expect(getComputedStyle(selected).backgroundColor).toBe(expected);
          expect(getComputedStyle(selected).backgroundImage).not.toContain(
            "gradient",
          );
          expect(getComputedStyle(unselected).backgroundColor).not.toBe(
            expected,
          );
          expect(getComputedStyle(disabled).opacity).toBe("0.7");
          if (role === "checkbox") {
            expect(getComputedStyle(disabled).backgroundColor).toBe(expected);
          }

          // Hover and pressed rules must not replace a checked card's item fill.
          for (const rule of Array.from(style.sheet!.cssRules)) {
            if (!(rule instanceof CSSStyleRule)) continue;
            if (!/:hover|:active/.test(rule.selectorText)) continue;
            const stateSelector = rule.selectorText.replace(
              /:hover|:active/g,
              "",
            );
            if (!selected.matches(stateSelector)) continue;
            expect(rule.style.getPropertyValue("background-color")).toBe("");
            expect(rule.style.getPropertyValue("background-image")).toBe("");
          }
          rerender(
            role === "checkbox" ? (
              <CheckboxCards
                items={items}
                value={["selected"]}
                depth={depth}
                disabled
              />
            ) : (
              <RadioCards
                items={items}
                value="selected"
                depth={depth}
                disabled
              />
            ),
          );
          expect(getComputedStyle(selected).backgroundColor).toBe(expected);
          expect(getComputedStyle(selected).opacity).toBe("0.7");
        } finally {
          style.remove();
        }
      },
    );

    it("uses a one-pixel inset border only on selected cards", () => {
      const items = [
        { value: "selected", title: "Selected" },
        { value: "unselected", title: "Unselected" },
      ];
      render(
        role === "checkbox" ? (
          <CheckboxCards items={items} value={["selected"]} />
        ) : (
          <RadioCards items={items} value="selected" />
        ),
      );
      const style = document.createElement("style");
      style.textContent = readFileSync(
        "src/react/shared/choiceCard.css",
        "utf8",
      );
      document.head.append(style);
      try {
        // jsdom does not compute pseudo-element styles, so check the rule
        // against the rendered selection state and inspect its declarations.
        const selection = Array.from(style.sheet!.cssRules).find(
          (rule): rule is CSSStyleRule =>
            rule instanceof CSSStyleRule &&
            rule.selectorText.endsWith("::after") &&
            rule.style.getPropertyValue("border") !== "",
        )!;
        const selector = selection.selectorText.replace("::after", "");
        expect(
          screen.getByRole(role, { name: "Selected" }).matches(selector),
        ).toBe(true);
        expect(
          screen.getByRole(role, { name: "Unselected" }).matches(selector),
        ).toBe(false);
        expect(selection.style.getPropertyValue("border")).toBe(
          "1px solid var(--dn-color-accent)",
        );
        expect(selection.style.getPropertyValue("inset")).toBe("0");
        const focus = Array.from(style.sheet!.cssRules).find(
          (rule): rule is CSSStyleRule =>
            rule instanceof CSSStyleRule &&
            rule.selectorText.includes(":focus-visible"),
        )!;
        expect(focus.style.getPropertyValue("outline")).toBe(
          "1px solid var(--dn-color-focus)",
        );
        expect(focus.style.getPropertyValue("outline-offset")).toBe("0");
      } finally {
        style.remove();
      }
    });
  },
);
