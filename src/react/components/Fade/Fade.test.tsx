import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Fade } from "../../index";

describe("Fade", () => {
  it.each([
    ["fade-out-top", "height"],
    ["fade-out-bottom", "height"],
    ["fade-out-left", "width"],
    ["fade-out-right", "width"],
  ] as const)("uses the requested size as the %s %s", (direction, axis) => {
    const sheet = document.createElement("style");
    sheet.textContent = readFileSync(
      "src/react/components/Fade/Fade.css",
      "utf8",
    );
    document.head.append(sheet);
    try {
      const { container, rerender } = render(<Fade direction={direction} />);
      const fade = container.firstElementChild as HTMLElement;
      expect(getComputedStyle(fade).getPropertyValue("--dn-fade-size")).toBe(
        "64px",
      );

      rerender(<Fade direction={direction} size="clamp(2rem, 15%, 7rem)" />);
      const computed = getComputedStyle(fade);
      expect(computed.getPropertyValue("--dn-fade-size")).toBe(
        "clamp(2rem, 15%, 7rem)",
      );
      expect(computed[axis]).toBe("var(--dn-fade-size)");
      expect(fade.hasAttribute("size")).toBe(false);
    } finally {
      sheet.remove();
    }
  });

  it("preserves the legacy style override when size is omitted", () => {
    const { container, rerender } = render(
      <Fade style={{ "--dn-fade-size": "9rem" }} />,
    );
    const fade = container.firstElementChild as HTMLElement;
    expect(fade.style.getPropertyValue("--dn-fade-size")).toBe("9rem");

    rerender(<Fade size="7rem" style={{ "--dn-fade-size": "9rem" }} />);
    expect(fade.style.getPropertyValue("--dn-fade-size")).toBe("7rem");
  });

  it.each([
    [undefined, 0],
    [0, 0],
    [-3, -3],
    [3, 3],
  ] as const)(
    "uses depth %s for the fade color without painting a surface",
    (depth, expected) => {
      const { container } = render(<Fade depth={depth}>Fade content</Fade>);

      const fade = container.firstElementChild as HTMLElement;
      expect(fade.hasAttribute("data-dn-depth")).toBe(false);
      expect(fade.style.getPropertyValue("--dn-fade-color")).toBe(
        `var(--dn-color-depth-${expected})`,
      );
    },
  );
});
