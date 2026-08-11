import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toolbar } from "./index";

describe("Toolbar", () => {
  it("renders Toolbar Density layout contracts", () => {
    render(
      <Toolbar childrenStart="Left tools" childrenEnd="Right tools">
        Middle tools
      </Toolbar>,
    );

    const toolbar = screen.getByText("Middle tools").closest("[data-dn-depth]");
    expect(toolbar?.getAttribute("data-dn-depth")).toBe("1");
    expect(toolbar?.getAttribute("data-dn-size")).toBe("lg");
    expect(toolbar?.getAttribute("data-dn-padding")).toBe("md");
    expect((toolbar as HTMLElement | null)?.style.padding).toBe(
      "var(--dn-size-control-pad)",
    );
    expect(screen.getByText("Left tools")).toBeTruthy();
    expect(screen.getByText("Right tools")).toBeTruthy();
  });

  it("supports an explicit flush layout", () => {
    const { container } = render(<Toolbar padding="none" />);

    const toolbar = container.firstElementChild as HTMLElement;
    expect(toolbar.getAttribute("data-dn-padding")).toBe("none");
    expect(toolbar.style.padding).toBe("var(--dn-size-control-pad)");
  });
});
