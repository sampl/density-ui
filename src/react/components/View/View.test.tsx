import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { densityDepths, densityGaps, densityRadii } from "../../../core/index";
import { Button, View } from "../../index";

function attachViewStyles(callerStyles = "") {
  const sheet = document.createElement("style");
  sheet.textContent = `${readFileSync("src/react/components/View/View.css", "utf8")}\n${callerStyles}`;
  document.head.append(sheet);
  return sheet;
}

describe("View", () => {
  it("renders the default vertical flex layout", () => {
    const { container } = render(<View />);
    const view = container.firstElementChild as HTMLElement;
    expect(view.getAttribute("data-dn-layout")).toBe("flex");
    expect(view.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(view.getAttribute("data-dn-padding")).toBe("none");
    expect(view.hasAttribute("data-dn-gap")).toBe(false);
    expect(view.hasAttribute("data-dn-border")).toBe(false);
    expect(view.hasAttribute("data-dn-radius")).toBe(false);
    expect(view.hasAttribute("data-dn-flex")).toBe(false);
    expect(view.hasAttribute("data-dn-depth")).toBe(false);
    expect(view.hasAttribute("data-dn-view-height")).toBe(false);
    expect(view.hasAttribute("data-dn-view-overflow")).toBe(false);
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

  it("fills the available height and allows caller CSS to override it", () => {
    const sheet = attachViewStyles(".caller-height { height: 5rem; }");
    try {
      const { getByTestId, rerender } = render(
        <View data-testid="view" height="full" />,
      );
      const view = getByTestId("view");
      expect(getComputedStyle(view).height).toBe("100%");
      expect(view.hasAttribute("height")).toBe(false);

      rerender(
        <View data-testid="view" height="full" className="caller-height" />,
      );
      expect(getComputedStyle(view).height).toBe("5rem");
    } finally {
      sheet.remove();
    }
  });

  it.each(["fill", "grow", "fixed"] as const)(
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

  it.each([
    ["horizontal", "minInlineSize", "minBlockSize"],
    ["vertical", "minBlockSize", "minInlineSize"],
  ] as const)(
    "grows from the content basis and resets the %s flex parent's main-axis minimum",
    (orientation, mainAxis, crossAxis) => {
      const sheet = attachViewStyles(
        readFileSync("src/core/styles/layout.css", "utf8"),
      );
      try {
        const { getByTestId } = render(
          <View orientation={orientation}>
            <View data-testid="child" flex="grow" />
          </View>,
        );
        const computed = getComputedStyle(getByTestId("child"));
        expect(computed.flex).toBe("1 1 auto");
        expect(Number.parseFloat(computed[mainAxis])).toBe(0);
        expect(computed[crossAxis]).toBe("");
      } finally {
        sheet.remove();
      }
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

  it("sets explicit grid tracks with content-sized and shrinkable slots", () => {
    const { getByTestId } = render(
      <View
        data-testid="view"
        layout="grid"
        columns={["min-content", "fill", "max-content"]}
        rows={["auto", "fill", "auto"]}
      />,
    );

    const view = getByTestId("view");
    expect(view.hasAttribute("data-dn-view-grid-columns")).toBe(true);
    expect(view.hasAttribute("data-dn-view-grid-rows")).toBe(true);
    expect(view.style.getPropertyValue("--dn-view-grid-columns")).toBe(
      "min-content minmax(0, 1fr) max-content",
    );
    expect(view.style.getPropertyValue("--dn-view-grid-rows")).toBe(
      "auto minmax(0, 1fr) auto",
    );
    expect(view.style.gridTemplateColumns).toBe("");
    expect(view.style.gridTemplateRows).toBe("");
    expect(view.hasAttribute("columns")).toBe(false);
    expect(view.hasAttribute("rows")).toBe(false);
  });

  it("applies mixed tracks through CSS that caller layout rules can override", () => {
    const sheet = attachViewStyles(`
      .caller-grid {
        grid-template-columns: 12rem;
        grid-template-rows: auto auto;
      }
    `);
    try {
      const renderGrid = (className?: string) => (
        <View
          data-testid="view"
          className={className}
          layout="grid"
          columns={["auto", "fill"]}
          rows={["auto", "fill"]}
        />
      );
      const { getByTestId, rerender } = render(renderGrid());
      const view = getByTestId("view");
      const tracks = getComputedStyle(view);
      expect(tracks.gridTemplateColumns).toBe("var(--dn-view-grid-columns)");
      expect(tracks.gridTemplateRows).toBe("var(--dn-view-grid-rows)");

      rerender(renderGrid("caller-grid"));
      const overridden = getComputedStyle(view);
      expect(overridden.gridTemplateColumns).toBe("12rem");
      expect(overridden.gridTemplateRows).toBe("auto auto");
    } finally {
      sheet.remove();
    }
  });

  it("clears explicit tracks when layout changes and leaves empty track lists to CSS", () => {
    const { getByTestId, rerender } = render(
      <View
        data-testid="view"
        layout="grid"
        columns={["fill"]}
        rows={["auto"]}
      />,
    );
    const view = getByTestId("view");

    rerender(<View data-testid="view" columns={["fill"]} rows={["auto"]} />);
    expect(view.hasAttribute("data-dn-view-grid-columns")).toBe(false);
    expect(view.hasAttribute("data-dn-view-grid-rows")).toBe(false);
    expect(view.style.getPropertyValue("--dn-view-grid-columns")).toBe("");
    expect(view.style.getPropertyValue("--dn-view-grid-rows")).toBe("");

    rerender(<View data-testid="view" layout="grid" columns={[]} rows={[]} />);
    expect(view.hasAttribute("data-dn-view-grid-columns")).toBe(false);
    expect(view.hasAttribute("data-dn-view-grid-rows")).toBe(false);
  });

  it("combines numeric columns and explicit rows with a caller style override", () => {
    const { getByTestId } = render(
      <View
        data-testid="view"
        layout="grid"
        columns={2}
        rows={["fill"]}
        style={{ gridTemplateRows: "10rem" }}
      />,
    );

    const view = getByTestId("view");
    expect(view.style.gridTemplateColumns).toBe("repeat(2, minmax(0, 1fr))");
    expect(view.style.gridTemplateRows).toBe("10rem");
    expect(view.style.getPropertyValue("--dn-view-grid-rows")).toBe(
      "minmax(0, 1fr)",
    );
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

  it.each(["none", "sm", "md", "lg"] as const)(
    "keeps child defaults local inside a %s View",
    (padding) => {
      const { getByTestId } = render(
        <View padding={padding}>
          <View data-testid="child-view" />
          <Button data-testid="child-button">Action</Button>
          <Button data-testid="override" padding="sm">
            Compact
          </Button>
        </View>,
      );
      expect(getByTestId("child-view").getAttribute("data-dn-padding")).toBe(
        "none",
      );
      expect(getByTestId("child-button").getAttribute("data-dn-padding")).toBe(
        "md",
      );
      expect(getByTestId("override").getAttribute("data-dn-padding")).toBe(
        "sm",
      );
    },
  );

  it.each(["none", "sm", "md", "lg"] as const)(
    "renders %s padding",
    (padding) => {
      const { container } = render(<View padding={padding} />);
      expect(container.firstElementChild?.getAttribute("data-dn-padding")).toBe(
        padding,
      );
    },
  );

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

  it.each([
    ["start", "start"],
    ["center", "center"],
    ["end", "end"],
    ["stretch", "stretch"],
    ["between", "space-between"],
    ["around", "space-around"],
    ["evenly", "space-evenly"],
  ] as const)("aligns content with %s", (alignContent, expected) => {
    const sheet = attachViewStyles();
    try {
      const { getByTestId } = render(
        <View data-testid="view" layout="grid" alignContent={alignContent} />,
      );
      const view = getByTestId("view");
      expect(getComputedStyle(view).alignContent).toBe(expected);
      expect(view.hasAttribute("alignContent")).toBe(false);
    } finally {
      sheet.remove();
    }
  });

  it.each(["start", "center", "end", "stretch", "baseline"] as const)(
    "justifies grid items with %s and permits caller overrides",
    (justifyItems) => {
      const sheet = attachViewStyles();
      try {
        const { getByTestId, rerender } = render(
          <View data-testid="view" layout="grid" justifyItems={justifyItems} />,
        );
        const view = getByTestId("view");
        expect(getComputedStyle(view).justifyItems).toBe(justifyItems);
        expect(view.hasAttribute("justifyItems")).toBe(false);
        rerender(
          <View
            data-testid="view"
            layout="grid"
            justifyItems={justifyItems}
            style={{ justifyItems: "end", alignContent: "end" }}
            alignContent="start"
          />,
        );
        expect(getComputedStyle(view).justifyItems).toBe("end");
        expect(getComputedStyle(view).alignContent).toBe("end");
      } finally {
        sheet.remove();
      }
    },
  );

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
  it.each(["visible", "hidden", "clip", "auto", "scroll"] as const)(
    "applies %s overflow to the root layout box",
    (overflow) => {
      const { getByTestId, getByText } = render(
        <View data-testid="view" overflow={overflow}>
          <span>Content</span>
        </View>,
      );

      const view = getByTestId("view");
      expect(view.getAttribute("data-dn-view-overflow")).toBe(overflow);
      expect(view.hasAttribute("overflow")).toBe(false);
      expect(getByText("Content").parentElement).toBe(view);
    },
  );

  it("allows independent native overflow settings along each axis", () => {
    const sheet = attachViewStyles();
    try {
      const { getByTestId, rerender } = render(
        <View data-testid="view" overflow="clip" />,
      );
      const view = getByTestId("view");
      expect(getComputedStyle(view).overflow).toBe("clip");

      rerender(
        <View
          data-testid="view"
          overflow="clip"
          overflowX="hidden"
          overflowY="auto"
        />,
      );
      expect(view.getAttribute("data-dn-view-overflow-x")).toBe("hidden");
      expect(view.getAttribute("data-dn-view-overflow-y")).toBe("auto");
      expect(view.hasAttribute("overflowX")).toBe(false);
      expect(view.hasAttribute("overflowY")).toBe(false);
      expect(getComputedStyle(view).overflowX).toBe("hidden");
      expect(getComputedStyle(view).overflowY).toBe("auto");

      rerender(
        <View
          data-testid="view"
          overflowY="auto"
          style={{ overflowY: "scroll" }}
        />,
      );
      expect(view.hasAttribute("data-dn-view-overflow")).toBe(false);
      expect(view.hasAttribute("data-dn-view-overflow-x")).toBe(false);
      expect(getComputedStyle(view).overflowY).toBe("scroll");
    } finally {
      sheet.remove();
    }
  });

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
          overflow="hidden"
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
      expect(view.getAttribute("data-dn-view-overflow")).toBe("hidden");
      expect(view.hasAttribute("scroll")).toBe(false);
      expect(view.hasAttribute("scrollbarVisibility")).toBe(false);
    },
  );

  it.each(["vertical", "horizontal", "both"] as const)(
    "scrolls %s independently of horizontal layout orientation",
    (scroll) => {
      const { getByTestId, getByText, rerender } = render(
        <View data-testid="view" orientation="horizontal" scroll={scroll}>
          <span>Content</span>
        </View>,
      );
      const view = getByTestId("view");
      expect(view.getAttribute("data-dn-orientation")).toBe("horizontal");
      expect(
        getByText("Content").closest(`.dn-base-ui-scroll-area-${scroll}`)
          ?.parentElement,
      ).toBe(view);
      rerender(
        <View data-testid="view" scroll={false}>
          <span>Content</span>
        </View>,
      );
      expect(getByText("Content").parentElement).toBe(view);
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
