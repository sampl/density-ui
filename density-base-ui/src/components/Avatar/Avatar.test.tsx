import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar } from "../../index";

describe("Avatar", () => {
  it("inherits its surrounding size when omitted", () => {
    render(
      <div data-dn-size="lg">
        <Avatar alt="Sam" fallback="S" />
      </div>,
    );

    expect(
      screen.getByText("S").parentElement?.hasAttribute("data-dn-size"),
    ).toBe(false);
  });

  it("accepts shared Density sizes", () => {
    render(<Avatar alt="Sam" fallback="S" size="xl" />);

    expect(
      screen.getByText("S").parentElement?.getAttribute("data-dn-size"),
    ).toBe("xl");
  });
});
