import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { densityGaps, densityPaddings } from "density-css/contract";
import { View } from "../index";

describe("View", () => {
  it("renders the default vertical flex layout", () => {
    const { container } = render(<View />);
    const view = container.firstElementChild as HTMLElement;

    expect(view.getAttribute("data-dn-presentation")).toBe("view");
    expect(view.getAttribute("data-dn-layout")).toBe("flex");
    expect(view.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(view.getAttribute("data-dn-padding")).toBe("md");
    expect(view.hasAttribute("data-dn-gap")).toBe(false);
    expect(view.style.width).toBe("100%");
  });

  it("allows callers to override its default width", () => {
    const { container } = render(<View style={{ width: "24rem" }} />);

    expect((container.firstElementChild as HTMLElement).style.width).toBe(
      "24rem",
    );
  });

  it.each(densityPaddings)("renders %s padding", (padding) => {
    const { container } = render(<View padding={padding} />);
    expect(container.firstElementChild?.getAttribute("data-dn-padding")).toBe(
      padding,
    );
  });

  it.each(densityGaps)("renders %s gap", (gap) => {
    const { container } = render(<View gap={gap} />);
    expect(container.firstElementChild?.getAttribute("data-dn-gap")).toBe(gap);
  });

  it("renders flex layout attributes", () => {
    const { container } = render(
      <View
        align="baseline"
        depth="2"
        emphasis="secondary"
        justify="between"
        orientation="horizontal"
        wrap
      />,
    );
    const view = container.firstElementChild as HTMLElement;

    expect(view.getAttribute("data-dn-align")).toBe("baseline");
    expect(view.getAttribute("data-dn-depth")).toBe("2");
    expect(view.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(view.getAttribute("data-dn-justify")).toBe("between");
    expect(view.getAttribute("data-dn-orientation")).toBe("horizontal");
    expect(view.hasAttribute("data-dn-wrap")).toBe(true);
  });

  it("uses orientation as grid auto-flow and ignores wrap", () => {
    const { container } = render(
      <View layout="grid" orientation="horizontal" wrap />,
    );
    const view = container.firstElementChild as HTMLElement;

    expect(view.getAttribute("data-dn-layout")).toBe("grid");
    expect(view.getAttribute("data-dn-orientation")).toBe("horizontal");
    expect(view.hasAttribute("data-dn-wrap")).toBe(false);
  });

  it("marks a View as a hover reveal target only when configured", () => {
    const { container, rerender } = render(<View />);

    expect(
      (container.firstElementChild as HTMLElement).hasAttribute(
        "data-dn-reveal-target",
      ),
    ).toBe(false);

    rerender(<View hoverVisibility="hover" />);

    expect(
      (container.firstElementChild as HTMLElement).getAttribute(
        "data-dn-reveal-target",
      ),
    ).toBe("hover");
  });
});
