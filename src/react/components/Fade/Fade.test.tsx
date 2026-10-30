import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Fade } from "../../index";

describe("Fade", () => {
  it("uses density depth for the fade color without rendering a depth background", () => {
    const { container } = render(<Fade depth="3">Fade content</Fade>);

    const fade = container.firstElementChild as HTMLElement;
    expect(fade.hasAttribute("data-dn-depth")).toBe(false);
    expect(fade.style.getPropertyValue("--dn-fade-color")).toBe(
      "var(--dn-color-depth-3)",
    );
  });
});
