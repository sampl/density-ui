import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Input } from "./components/Input/Input";
import { NumberInput } from "./components/NumberInput/NumberInput";
import { Textarea } from "./components/Textarea/Textarea";
import { ChatInput } from "./components/ChatInput/ChatInput";
import { Select } from "./components/Select/Select";

it("themes editable placeholders in native, framed, and flush controls", () => {
  const style = document.createElement("style");
  style.textContent = [
    "src/core/styles/typable.css",
    "src/react/shared/InputFrame.css",
    "src/react/components/ChatInput/ChatInput.css",
  ]
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");
  document.head.append(style);
  try {
    render(
      <>
        <Input placeholder="Native" />
        <Input placeholder="Framed" childrenStart="Search" />
        <NumberInput
          value={null}
          onValueChange={() => {}}
          placeholder="Number"
        />
        <Textarea placeholder="Multiline" />
        <ChatInput placeholder="Composer" />
        <ChatInput border={false} placeholder="Flush" />
      </>,
    );
    // jsdom exposes authored pseudo-element rules without computing their styles.
    const rules = Array.from(style.sheet!.cssRules).filter(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule &&
        rule.selectorText.endsWith("::placeholder") &&
        rule.style.color === "var(--dn-color-text-placeholder)",
    );
    for (const placeholder of [
      "Native",
      "Framed",
      "Number",
      "Multiline",
      "Composer",
      "Flush",
    ]) {
      const control = screen.getByPlaceholderText(placeholder);
      expect(
        rules.some(
          (rule) =>
            control.matches(rule.selectorText.replace(/::placeholder$/, "")) &&
            rule.style.opacity === "1",
        ),
        placeholder,
      ).toBe(true);
    }
  } finally {
    style.remove();
  }
});

it.each([false, true])(
  "themes only empty Select values with custom formatter %s",
  (custom) => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Select/Select.css",
      "utf8",
    );
    document.head.append(style);
    const props = {
      "aria-label": "Layout",
      items: [{ value: "compact", title: "Compact", childrenStart: "C" }],
      placeholder: "Choose a layout",
      ...(custom
        ? { itemToStringLabel: (value: unknown) => String(value) }
        : {}),
    };
    try {
      const { rerender } = render(<Select {...props} value={null} />);
      const placeholder = screen.getByText("Choose a layout");
      expect(getComputedStyle(placeholder).color).toBe(
        "var(--dn-color-text-placeholder)",
      );
      document.body.setAttribute("data-dn-debug-mode", "");
      expect(getComputedStyle(placeholder).color).toBe("var(--dn-color-debug)");
      document.body.removeAttribute("data-dn-debug-mode");
      rerender(<Select {...props} value="compact" />);
      expect(
        screen.getByRole("combobox").querySelector("[data-placeholder]"),
      ).toBeNull();
    } finally {
      document.body.removeAttribute("data-dn-debug-mode");
      style.remove();
    }
  },
);
