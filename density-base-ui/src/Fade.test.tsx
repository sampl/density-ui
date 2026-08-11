import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Fade } from "./index";

describe("Fade", () => {
  it("uses density level for the fade color without rendering a level background", () => {
    const { container } = render(<Fade density-level="3">Fade content</Fade>);

    const fade = container.firstElementChild as HTMLElement;
    expect(fade.hasAttribute("data-dn-level")).toBe(false);
    expect(fade.style.getPropertyValue("--dn-fade-color")).toBe(
      "var(--dn-color-level-3)",
    );
  });
});
