import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Toggle } from "../../index";

describe("Toggle", () => {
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
