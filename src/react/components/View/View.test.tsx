import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityDepths, densityGaps } from "../../../core/index";
import { View } from "../../index";

describe("View", () => {
  it("renders the default vertical flex layout", () => {
    const { container } = render(<View />);
    const view = container.firstElementChild as HTMLElement;
    expect(view.getAttribute("data-dn-layout")).toBe("flex");
    expect(view.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(view.getAttribute("data-dn-padding")).toBeNull();
    expect(view.hasAttribute("data-dn-gap")).toBe(false);
    expect(view.hasAttribute("data-dn-border")).toBe(false);
    expect(view.hasAttribute("data-dn-depth")).toBe(false);
    expect(view.style.width).toBe("100%");
  });

  it.each(densityDepths)("keeps nested depth %s absolute", (depth) => {
    render(
      <View depth={-2} data-testid="outer">
        <View data-testid="transparent">
          <View depth={depth} data-testid="inner" />
        </View>
      </View>,
    );

    expect(screen.getByTestId("outer").getAttribute("data-dn-depth")).toBe(
      "-2",
    );
    expect(
      screen.getByTestId("transparent").hasAttribute("data-dn-depth"),
    ).toBe(false);
    expect(screen.getByTestId("inner").getAttribute("data-dn-depth")).toBe(
      String(depth),
    );
  });

  it.each(["none", "border"] as const)("renders border=%s", (border) => {
    const { container } = render(<View border={border} />);

    expect(container.firstElementChild?.getAttribute("data-dn-border")).toBe(
      border,
    );
  });

  it("preserves an explicit border data attribute", () => {
    const { container } = render(
      <View border="none" data-dn-border="border" />,
    );

    expect(container.firstElementChild?.getAttribute("data-dn-border")).toBe(
      "border",
    );
  });

  it("allows callers to override its default width", () => {
    const { container } = render(<View style={{ width: "24rem" }} />);

    expect((container.firstElementChild as HTMLElement).style.width).toBe(
      "24rem",
    );
  });

  it.each([true, false] as const)("renders %s padding", (padding) => {
    const { container } = render(<View padding={padding} />);
    expect(container.firstElementChild?.getAttribute("data-dn-padding")).toBe(
      padding ? null : "false",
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
        depth={2}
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

describe("View states", () => {
  it("replaces children with an accessible loading announcement", () => {
    const { container } = render(
      <View loading loadingLabel="Loading employees">
        <button>Hidden action</button>
      </View>,
    );
    expect(screen.getByRole("status").textContent).toContain(
      "Loading employees",
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("true");
    expect(container.firstElementChild?.hasAttribute("loading")).toBe(false);
  });

  it("requires explicit emptiness and restores children when cleared", () => {
    const { rerender } = render(
      <View empty emptyState={{ title: "No employees" }}>
        Directory
      </View>,
    );
    expect(screen.getByText("No employees")).toBeTruthy();
    expect(screen.queryByText("Directory")).toBeNull();
    rerender(<View>Directory</View>);
    expect(screen.getByText("Directory")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("replaces all children and other states with the shared error", () => {
    const { container } = render(
      <View loading empty error={{ title: "Unable to load employees" }}>
        <button>Hidden action</button>
      </View>,
    );
    expect(screen.getByRole("alert").textContent).toContain(
      "Unable to load employees",
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    expect(container.firstElementChild?.hasAttribute("aria-busy")).toBe(false);
  });

  it("gives loading priority over empty", () => {
    render(<View loading empty />);
    expect(screen.getByRole("status").textContent).toBe("Loading");
    expect(screen.queryByText("No items")).toBeNull();
  });
});
