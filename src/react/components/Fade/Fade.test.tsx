import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Fade } from "../../index";

describe("Fade", () => {
  it.each([
    [undefined, 0],
    [0, 0],
    [-2, -2],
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
