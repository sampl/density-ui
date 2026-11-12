import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { densityDepths, densityGaps, densityRadii } from "../../../core/index";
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
    expect(view.hasAttribute("data-dn-radius")).toBe(false);
    expect(view.hasAttribute("data-dn-flex")).toBe(false);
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

  it.each([
    [true, "border"],
    [false, "none"],
    ["block-start", "block-start"],
    [["inline-start", "block-end"], "inline-start block-end"],
    [[], null],
  ] as const)(
    "maps the border prop %j to the surface attribute",
    (border, value) => {
      const { container } = render(<View border={border} />);

      expect(container.firstElementChild?.getAttribute("data-dn-border")).toBe(
        value,
      );
    },
  );

  it("preserves an explicit border data attribute", () => {
    const { container } = render(
      <View border="none" data-dn-border="border" />,
    );

    expect(container.firstElementChild?.getAttribute("data-dn-border")).toBe(
      "border",
    );
  });

  it.each(densityRadii)(
    "renders the %s radius on the View surface",
    (radius) => {
      const { getByTestId } = render(
        <View data-testid="view" radius={radius} />,
      );

      expect(getByTestId("view").getAttribute("data-dn-radius")).toBe(radius);
    },
  );

  it("allows callers to override its default width", () => {
    const { container } = render(<View style={{ width: "24rem" }} />);

    expect((container.firstElementChild as HTMLElement).style.width).toBe(
      "24rem",
    );
  });

  it("uses auto width when requested", () => {
    const { getByTestId } = render(<View data-testid="view" width="auto" />);

    const view = getByTestId("view");
    expect(view.style.width).toBe("auto");
    expect(view.hasAttribute("width")).toBe(false);
  });

  it.each(["fill", "fixed"] as const)(
    "sets flex=%s without changing width or the View's own layout",
    (flex) => {
      const { getByTestId } = render(
        <View data-testid="view" flex={flex} layout="grid" width="auto" />,
      );

      const view = getByTestId("view");
      expect(view.getAttribute("data-dn-flex")).toBe(flex);
      expect(view.getAttribute("data-dn-layout")).toBe("grid");
      expect(view.style.width).toBe("auto");
      expect(view.hasAttribute("flex")).toBe(false);
    },
  );

  it("renders equal-width columns in a grid", () => {
    const { getByTestId } = render(
      <View data-testid="view" layout="grid" columns={3} />,
    );

    const view = getByTestId("view");
    expect(view.style.gridTemplateColumns).toBe("repeat(3, minmax(0, 1fr))");
    expect(view.hasAttribute("columns")).toBe(false);
  });

  it("leaves flex layout and invalid column counts without grid tracks", () => {
    const { getByTestId } = render(
      <>
        <View data-testid="flex" columns={3} />
        <View data-testid="grid" layout="grid" columns={1.5} />
      </>,
    );

    expect(getByTestId("flex").style.gridTemplateColumns).toBe("");
    expect(getByTestId("grid").style.gridTemplateColumns).toBe("");
  });

  it("lets caller styles override width and column sizing", () => {
    const { getByTestId } = render(
      <View
        data-testid="view"
        width="auto"
        layout="grid"
        columns={3}
        style={{ width: "24rem", gridTemplateColumns: "1fr auto" }}
      />,
    );

    const view = getByTestId("view");
    expect(view.style.width).toBe("24rem");
    expect(view.style.gridTemplateColumns).toBe("1fr auto");
  });

  it.each([true, false] as const)("renders %s padding", (padding) => {
    const { container } = render(<View padding={padding} />);
    expect(container.firstElementChild?.getAttribute("data-dn-padding")).toBe(
      padding ? null : "false",
    );
  });

  it.each(["sm", "md", "lg"] as const)(
    "applies the %s padding preset without changing the size scope",
    (padding) => {
      const { getByTestId } = render(
        <View data-testid="view" padding={padding} size="xs" />,
      );

      const view = getByTestId("view");
      expect(view.getAttribute("data-dn-padding")).toBe(padding);
      expect(view.getAttribute("data-dn-size")).toBe("xs");
    },
  );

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

describe("View scrolling", () => {
  it("keeps children and native scroll handling on the root by default", () => {
    const onScroll = vi.fn();
    const { getByTestId, getByText } = render(
      <View data-testid="view" onScroll={onScroll}>
        <span>Content</span>
      </View>,
    );

    const view = getByTestId("view");
    expect(getByText("Content").parentElement).toBe(view);
    fireEvent.scroll(view);
    expect(onScroll).toHaveBeenCalledOnce();
  });

  it.each([
    {
      orientation: undefined,
      visibility: undefined,
      axis: "vertical",
      scrollbar: "hover",
    },
    {
      orientation: "horizontal",
      visibility: "always",
      axis: "horizontal",
      scrollbar: "always",
    },
  ] as const)(
    "uses $axis scrolling with $scrollbar scrollbars",
    ({ orientation, visibility, axis, scrollbar }) => {
      const { getByTestId, getByText } = render(
        <View
          data-testid="view"
          orientation={orientation}
          scroll
          scrollbarVisibility={visibility}
          style={{ height: 120 }}
        >
          Scrollable content
        </View>,
      );

      const view = getByTestId("view");
      const scrollArea = getByText("Scrollable content").closest(
        `.dn-base-ui-scroll-area-${axis}.dn-base-ui-scroll-area-scrollbar-${scrollbar}`,
      );
      expect(scrollArea?.parentElement).toBe(view);
      expect(view.hasAttribute("scroll")).toBe(false);
      expect(view.hasAttribute("scrollbarVisibility")).toBe(false);
    },
  );

  it("starts at the bottom and can return there after scrolling away", async () => {
    const { getByText, queryByRole, findByRole } = render(
      <View
        scroll
        scrollAnchor="bottom"
        showReturnToBottom
        style={{ height: 120 }}
      >
        Scrollable content
      </View>,
    );
    const viewport = getByText("Scrollable content").closest(
      ".dn-base-ui-scroll-area-viewport",
    ) as HTMLDivElement;
    Object.defineProperties(viewport, {
      clientHeight: { configurable: true, value: 120 },
      scrollHeight: { configurable: true, value: 400 },
    });

    await waitFor(() => expect(viewport.scrollTop).toBe(400));
    expect(queryByRole("button", { name: "Return to bottom" })).toBeNull();

    viewport.scrollTop = 0;
    fireEvent.scroll(viewport);
    fireEvent.click(await findByRole("button", { name: "Return to bottom" }));

    expect(viewport.scrollTop).toBe(400);
    expect(queryByRole("button", { name: "Return to bottom" })).toBeNull();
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

  it("keeps fallback presentations outside the scroll area", () => {
    const { container, rerender } = render(
      <View scroll loading>
        Scrollable content
      </View>,
    );

    expect(screen.getByRole("status").textContent).toBe("Loading");
    expect(container.querySelector(".dn-base-ui-scroll-area")).toBeNull();

    rerender(<View scroll>Scrollable content</View>);

    expect(
      screen
        .getByText("Scrollable content")
        .closest(".dn-base-ui-scroll-area-viewport"),
    ).not.toBeNull();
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
