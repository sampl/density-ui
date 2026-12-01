import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { Toggle } from "../../index";

describe("Toggle", () => {
  it.each([undefined, false])(
    "preserves normal geometry when square is %s",
    (square) => {
      render(
        <Toggle
          aria-label="Format"
          square={square}
          pressed={false}
          onPressedChange={() => {}}
        >
          Format
        </Toggle>,
      );
      const toggle = screen.getByRole("button", { name: "Format" });
      expect(toggle.hasAttribute("data-dn-toggle-square")).toBe(false);
      expect(toggle.style.aspectRatio).toBe("");
      expect(toggle.style.width).toBe("");
      expect(toggle.hasAttribute("square")).toBe(false);
    },
  );

  it.each([undefined, "none", "sm", "md", "lg"] as const)(
    "matches normal and square heights with %s padding",
    (padding) => {
      const sheet = document.createElement("style");
      sheet.textContent = readFileSync(
        "src/react/components/Toggle/Toggle.css",
        "utf8",
      );
      document.head.append(sheet);
      try {
        render(
          <>
            <Toggle padding={padding} pressed onPressedChange={() => {}}>
              Normal
            </Toggle>
            <Toggle
              padding={padding}
              square
              aria-label="Bold"
              pressed
              onPressedChange={() => {}}
            >
              <svg width="16" height="16" />
            </Toggle>
          </>,
        );
        const normal = screen.getByRole("button", { name: "Normal" });
        const square = screen.getByRole("button", { name: "Bold" });
        expect(getComputedStyle(square).height).toBe(
          getComputedStyle(normal).height,
        );
        expect(getComputedStyle(square).width).toBe(
          getComputedStyle(normal).height,
        );
        expect(square.getAttribute("data-dn-padding")).toBe(padding ?? "md");
        expect(square.getAttribute("aria-pressed")).toBe("true");
        expect(square.querySelector("svg")?.getAttribute("width")).toBe("16");
        expect(getComputedStyle(square).flexShrink).toBe("0");
      } finally {
        sheet.remove();
      }
    },
  );

  it("preserves caller height callbacks", () => {
    render(
      <Toggle
        square
        padding="none"
        aria-label="Custom format"
        pressed
        onPressedChange={() => {}}
        style={(state) => ({ height: 30, opacity: state.pressed ? 0.5 : 1 })}
      >
        <svg width="24" height="16" />
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Custom format" });
    expect(toggle.style.height).toBe("30px");
    expect(toggle.style.opacity).toBe("0.5");
  });

  it("renders size as a Density presentation attribute", () => {
    render(
      <Toggle pressed={false} size="sm" onPressedChange={() => {}}>
        Day
      </Toggle>,
    );

    const toggle = screen.getByRole("button", { name: "Day" });

    expect(toggle.hasAttribute("data-dn-clickable")).toBe(true);
    expect(toggle.classList.contains("dn-base-ui-toggle")).toBe(true);
    expect(toggle.getAttribute("data-dn-radius")).toBe("sm");
    expect(toggle.getAttribute("data-dn-size")).toBe("sm");
  });
});
