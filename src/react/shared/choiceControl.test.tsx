import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Checkbox,
  CheckboxCards,
  CheckboxGroup,
  RadioCards,
  RadioGroup,
} from "../index";

const kinds = [
  "checkbox",
  "checkbox group",
  "radio group",
  "checkbox cards",
  "radio cards",
] as const;

function example(kind: (typeof kinds)[number], selected = "selected") {
  const items = [
    { value: "selected", title: "Selected" },
    { value: "unselected", title: "Unselected" },
    { value: "disabled", title: "Disabled", disabled: true },
  ];
  const values = [selected, "disabled"];
  switch (kind) {
    case "checkbox":
      return (
        <>
          <Checkbox checked title="Selected" />
          <Checkbox checked={false} title="Unselected" />
          <Checkbox checked={false} indeterminate title="Partial" />
          <Checkbox checked disabled title="Disabled" />
        </>
      );
    case "checkbox group":
      return <CheckboxGroup items={items} value={values} />;
    case "radio group":
      return <RadioGroup items={items} value={selected} />;
    case "checkbox cards":
      return <CheckboxCards items={items} value={values} showIndicator />;
    case "radio cards":
      return <RadioCards items={items} value={selected} showIndicator />;
  }
}

const rgb = (hex: string) =>
  `rgb(${[1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)).join(", ")})`;

describe.each(kinds)("%s control backgrounds", (kind) => {
  it.each(["light", "dark"] as const)(
    "uses the %s item fill without replacing selection marks",
    (mode) => {
      const palette = readFileSync(
        `src/theme/themes/density-modern-${mode}.css`,
        "utf8",
      );
      const color = (name: string) =>
        palette.match(new RegExp(`--dn-color-${name}:\\s*(#[a-f0-9]{6})`))![1];
      const colors = Object.fromEntries(
        ["item", "surface-hover", "accent", "text", "text-secondary"].map(
          (name) => [name, color(name)],
        ),
      );
      const style = document.createElement("style");
      // Resolve palette inputs because JSDOM leaves custom properties unresolved.
      style.textContent = [
        "src/react/components/Checkbox/Checkbox.css",
        "src/react/components/RadioGroup/RadioGroup.css",
        "src/react/shared/choiceCard.css",
      ]
        .map((file) => readFileSync(file, "utf8"))
        .join("\n")
        .replace(
          /var\(--dn-color-([\w-]+)\)/g,
          (value, name: string) => colors[name] ?? value,
        );
      document.head.append(style);
      const { container, rerender } = render(example(kind));
      try {
        const verify = () => {
          const controls = container.querySelectorAll<HTMLElement>(
            ".dn-base-ui-checkbox-control, .dn-base-ui-radio-control",
          );
          expect(controls.length).toBeGreaterThanOrEqual(3);
          for (const control of controls) {
            const root = control.parentElement!;
            const disabled = root.hasAttribute("data-disabled");
            const selected =
              root.hasAttribute("data-checked") ||
              root.hasAttribute("data-indeterminate");
            expect(getComputedStyle(control).backgroundColor).toBe(
              rgb(colors.item),
            );
            const marker = control.firstElementChild;
            if (disabled) {
              expect(getComputedStyle(root).opacity).toBe("0.7");
            }
            if (!selected) continue;
            expect(marker).toBeTruthy();
            const foreground = getComputedStyle(
              control.classList.contains("dn-base-ui-radio-control")
                ? marker!
                : control,
            );
            expect(
              control.classList.contains("dn-base-ui-radio-control")
                ? foreground.backgroundColor
                : foreground.color,
            ).toBe(
              rgb(
                disabled
                  ? colors["text-secondary"]
                  : control.classList.contains("dn-base-ui-radio-control")
                    ? colors.text
                    : colors.accent,
              ),
            );
          }
        };
        verify();
        // A disabled selected radio must keep both the well and its visible dot.
        if (kind.startsWith("radio")) {
          rerender(example(kind, "disabled"));
          verify();
        }
      } finally {
        style.remove();
      }
    },
  );
});
