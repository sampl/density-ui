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

  it("uses size-aware square geometry without changing corners or selection", () => {
    const sheet = document.createElement("style");
    sheet.textContent = readFileSync(
      "src/react/components/Toggle/Toggle.css",
      "utf8",
    );
    document.head.append(sheet);
    try {
      const { rerender } = render(
        <Toggle
          aria-label="Bold"
          pressed
          square
          size="sm"
          onPressedChange={() => {}}
        >
          <svg width="16" height="16" />
        </Toggle>,
      );
      const toggle = screen.getByRole("button", { name: "Bold" });
      expect(toggle.style.aspectRatio).toBe("1 / 1");
      expect(toggle.style.width).toBe("var(--dn-size-current-height)");
      expect(toggle.style.padding).toBe("0px");
      expect(toggle.getAttribute("data-dn-size")).toBe("sm");
      expect(toggle.getAttribute("data-dn-radius")).toBe("sm");
      expect(toggle.getAttribute("aria-pressed")).toBe("true");
      expect(getComputedStyle(toggle).alignSelf).toBe("center");
      expect(getComputedStyle(toggle).flexShrink).toBe("0");
      rerender(
        <Toggle
          aria-label="Bold"
          pressed
          square
          size="lg"
          onPressedChange={() => {}}
        >
          <svg width="16" height="16" />
        </Toggle>,
      );
      expect(toggle.getAttribute("data-dn-size")).toBe("lg");
      expect(toggle.style.width).toBe("var(--dn-size-current-height)");
      expect(toggle.hasAttribute("square")).toBe(false);
    } finally {
      sheet.remove();
    }
  });

  it("fits unpadded square content and preserves caller height overrides", () => {
    const { rerender } = render(
      <Toggle
        aria-label="Custom format"
        pressed={false}
        square
        padding={false}
        onPressedChange={() => {}}
      >
        <svg width="24" height="16" />
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Custom format" });
    expect(toggle.style.width).toBe("max-content");
    expect(toggle.style.height).toBe("auto");
    expect(toggle.querySelector("svg")?.getAttribute("width")).toBe("24");
    rerender(
      <Toggle
        aria-label="Custom format"
        pressed
        square
        padding={false}
        onPressedChange={() => {}}
        style={(state) => ({ height: 30, opacity: state.pressed ? 0.5 : 1 })}
      >
        <svg width="24" height="16" />
      </Toggle>,
    );
    expect(toggle.style.height).toBe("30px");
    expect(toggle.style.opacity).toBe("0.5");
    expect(toggle.style.width).toBe("max-content");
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
