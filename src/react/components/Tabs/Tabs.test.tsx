import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { Button, setDensityDebugMode, Tabs, View } from "../../index";

const items = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
];

const tabsStyles = readFileSync("./src/react/components/Tabs/Tabs.css", "utf8");

describe("Tabs", () => {
  it("applies a custom radius to both ordinary and dismissable button tab surfaces", () => {
    render(
      <Tabs
        items={[items[0], { ...items[1], dismissable: true }]}
        radius="full"
        value="overview"
      />,
    );
    const ordinary = screen.getByRole("tab", { name: "Overview" });
    const dismissable = screen.getByRole("tab", { name: "Activity" });
    expect(ordinary.getAttribute("data-dn-radius")).toBe("full");
    expect(dismissable.parentElement?.getAttribute("data-dn-radius")).toBe(
      "full",
    );
    expect(dismissable.getAttribute("data-dn-radius")).toBe("none");
    expect(
      screen.getByRole("tablist").hasAttribute("data-dn-tabs-equal-width"),
    ).toBe(false);
  });

  it("keeps ordinary horizontal tabs from shrinking while equal-width tabs share space", () => {
    const style = document.createElement("style");
    style.textContent = tabsStyles;
    document.head.append(style);
    try {
      const { rerender } = render(<Tabs items={items} value="overview" />);
      for (const tab of screen.getAllByRole("tab")) {
        expect(getComputedStyle(tab.parentElement!).flexShrink).toBe("0");
        expect(getComputedStyle(tab).flexShrink).toBe("0");
      }
      rerender(<Tabs items={items} value="overview" equalWidth />);
      for (const tab of screen.getAllByRole("tab")) {
        expect(getComputedStyle(tab.parentElement!).flexShrink).toBe("1");
        expect(getComputedStyle(tab).flexShrink).toBe("1");
      }
    } finally {
      style.remove();
    }
  });

  it("shares horizontal space equally up to the requested width, including the Close control", () => {
    const style = document.createElement("style");
    style.textContent = tabsStyles;
    document.head.append(style);
    const tabItems = [items[0], { ...items[1], dismissable: true }];

    try {
      const { rerender } = render(
        <Tabs
          items={tabItems}
          equalWidth={{ maxWidth: "11rem" }}
          value="overview"
        />,
      );
      for (const tab of screen.getAllByRole("tab")) {
        const itemStyle = getComputedStyle(tab.parentElement!);
        expect(itemStyle.flexGrow).toBe("1");
        expect(itemStyle.maxWidth).toBe("11rem");
        expect(getComputedStyle(tab).flexGrow).toBe("1");
      }
      expect(
        screen
          .getByRole("tab", { name: "Overview" })
          .getAttribute("data-dn-radius"),
      ).toBe("sm");

      rerender(
        <Tabs
          items={tabItems}
          equalWidth
          orientation="vertical"
          value="overview"
        />,
      );
      expect(
        screen.getByRole("tablist").hasAttribute("data-dn-tabs-equal-width"),
      ).toBe(false);
    } finally {
      style.remove();
    }
  });

  it.each(["button", "block", "underline", "well"] as const)(
    "aligns %s tab labels to the start",
    (tabStyle) => {
      const style = document.createElement("style");
      style.textContent = tabsStyles;
      document.head.append(style);

      try {
        render(<Tabs items={items} tabStyle={tabStyle} value="overview" />);
        for (const tab of screen.getAllByRole("tab")) {
          expect(getComputedStyle(tab).textAlign).toBe("start");
        }
      } finally {
        style.remove();
      }
    },
  );

  it("uses depth for the well without adding surfaces to individual tabs", () => {
    render(<Tabs items={items} tabStyle="well" depth={2} value="overview" />);
    expect(screen.getByRole("tablist").getAttribute("data-dn-depth")).toBe("2");
    for (const tab of screen.getAllByRole("tab")) {
      expect(tab.hasAttribute("data-dn-depth")).toBe(false);
    }
    expect(
      within(screen.getByRole("tablist")).getByRole("presentation", {
        hidden: true,
      }).className,
    ).toBe("dn-base-ui-tabs-well-indicator");
  });

  it.each(["horizontal", "vertical"] as const)(
    "keeps a %s well sized to its tabs",
    (orientation) => {
      const style = document.createElement("style");
      style.textContent = tabsStyles;
      document.head.append(style);
      try {
        render(
          <Tabs
            items={items}
            tabStyle="well"
            orientation={orientation}
            scrollable={false}
            value="overview"
          />,
        );
        const listStyle = getComputedStyle(screen.getByRole("tablist"));
        expect(listStyle.width).toBe("fit-content");
        expect(listStyle.maxWidth).toBe("100%");
      } finally {
        style.remove();
      }
    },
  );

  it("gives the selected well tile a button fill and subtle shadow without a border", () => {
    const style = document.createElement("style");
    style.textContent = tabsStyles;
    document.head.append(style);
    try {
      render(<Tabs items={items} tabStyle="well" value="overview" />);
      const indicator = within(screen.getByRole("tablist")).getByRole(
        "presentation",
        { hidden: true },
      );
      expect(indicator.hasAttribute("data-dn-border")).toBe(false);
      expect(indicator.getAttribute("data-dn-shadow")).toBe("xs");
      expect(indicator.getAttribute("data-dn-emphasis")).toBe("primary");
      expect(getComputedStyle(indicator).backgroundColor).toBe(
        "var(--dn-clickable-selected-background)",
      );
    } finally {
      style.remove();
    }
  });

  it("keeps an explicitly requested well depth", () => {
    render(<Tabs items={items} tabStyle="well" depth={0} value="overview" />);
    expect(screen.getByRole("tablist").getAttribute("data-dn-depth")).toBe("0");
  });

  it("updates the well highlight extent when selection moves to a dismissable tab", () => {
    const wellItems = [
      ...items,
      { id: "document", label: "Document", dismissable: true },
    ];
    const { rerender } = render(
      <Tabs items={wellItems} tabStyle="well" value="overview" />,
    );
    expect(
      within(screen.getByRole("tablist"))
        .getByRole("presentation", { hidden: true })
        .hasAttribute("data-dn-dismissable"),
    ).toBe(false);
    rerender(<Tabs items={wellItems} tabStyle="well" value="document" />);
    expect(
      within(screen.getByRole("tablist"))
        .getByRole("presentation", { hidden: true })
        .hasAttribute("data-dn-dismissable"),
    ).toBe(true);
    expect(
      screen
        .getByRole("tab", { name: "Document" })
        .getAttribute("aria-selected"),
    ).toBe("true");
  });

  it("retains well surfaces and orientation inside a scroll area", () => {
    render(
      <Tabs
        items={items}
        tabStyle="well"
        orientation="vertical"
        scrollable
        value="overview"
      />,
    );
    const list = screen.getByRole("tablist");
    expect(list.getAttribute("data-dn-depth")).toBe("-1");
    expect(list.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(list.closest(".dn-base-ui-tabs-scroll-area")).not.toBeNull();
  });

  it.each([
    ["horizontal", ["fade-out-left", "fade-out-right"]],
    ["vertical", ["fade-out-top", "fade-out-bottom"]],
  ] as const)(
    "fades overflowing edges of %s tab lists at their requested depth",
    (orientation, directions) => {
      const { container } = render(
        <Tabs
          items={items}
          orientation={orientation}
          scrollable
          depth={2}
          value="overview"
        />,
      );
      const fades = [
        ...container.querySelectorAll<HTMLElement>(
          ".dn-base-ui-scroll-area-fade",
        ),
      ];
      expect(fades.map((fade) => fade.dataset.dnFadeDirection)).toEqual(
        directions,
      );
      for (const fade of fades) {
        expect(fade.style.getPropertyValue("--dn-fade-color")).toBe(
          "var(--dn-color-depth-2)",
        );
        expect(fade.getAttribute("aria-hidden")).toBe("true");
      }
    },
  );

  it("colors only the selected underline in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = tabsStyles;
    document.head.append(style);

    try {
      render(<Tabs items={items} tabStyle="underline" value="overview" />);
      const underlines = () =>
        screen
          .getAllByRole("tab")
          .map((tab) =>
            getComputedStyle(tab).getPropertyValue("border-block-end-color"),
          );
      const normal = underlines();

      setDensityDebugMode(true);
      expect(underlines()).toEqual(["var(--dn-color-debug)", normal[1]]);

      setDensityDebugMode(false);
      expect(underlines()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("uses step-down color for standalone slot icons", () => {
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-start > svg,\s*\.dn-base-ui-tabs-end > svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-tab:is\(:disabled, \[data-disabled\]\),\s*\.dn-base-ui-tabs-tab\[data-dn-appearance="filled"\]\[data-dn-emphasis="primary"\]\[data-dn-tabs-style="button"\],\s*\.dn-base-ui-tabs-item\[data-dn-appearance="filled"\]\[data-dn-emphasis="primary"\]\[data-dn-tabs-style="button"\]\s*> \.dn-base-ui-tabs-tab\s*\)\s*> :is\(\.dn-base-ui-tabs-start, \.dn-base-ui-tabs-end\)\s*> svg\s*\{[^}]*color: currentColor;/s,
    );
  });

  it("reports item dismissal without selecting the tab", () => {
    const onItemDismiss = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Tabs
        aria-label="Project sections"
        items={[{ id: "overview", label: "Overview", dismissable: true }]}
        onItemDismiss={onItemDismiss}
        onValueChange={onValueChange}
        value="overview"
      />,
    );

    const close = screen.getByRole("button", { name: "Close" });
    expect(close.closest("[role=tab]")).toBeNull();
    expect(
      close.parentElement?.classList.contains("dn-base-ui-tabs-item"),
    ).toBe(true);
    expect(close.parentElement?.hasAttribute("data-dn-clickable")).toBe(true);
    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .hasAttribute("data-dn-clickable"),
    ).toBe(false);
    fireEvent.click(close);
    expect(onItemDismiss).toHaveBeenCalledWith("overview");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("keeps dismissable tab labels in the wrapper clickable color", () => {
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-item\[data-dn-clickable\]\s+\.dn-base-ui-tabs-tab\s*\{[^}]*color:\s*inherit;/s,
    );
  });

  it("gives button tabs component-owned clickable geometry", () => {
    render(<Tabs aria-label="Example tabs" items={items} value="overview" />);

    const overview = screen.getByRole("tab", { name: "Overview" });
    expect(overview.hasAttribute("data-dn-clickable")).toBe(true);
    expect(overview.getAttribute("data-dn-radius")).toBe("sm");
    expect(overview.closest(".dn-base-ui-scroll-area")).not.toBeNull();
  });

  it("allows opting out of scroll wrapping", () => {
    render(<Tabs items={items} scrollable={false} value="overview" />);

    expect(
      screen.getByRole("tablist").closest(".dn-base-ui-scroll-area"),
    ).toBeNull();
  });

  it.each(["horizontal", "vertical"] as const)(
    "scrolls only the %s tab list and preserves keyboard navigation",
    async (orientation) => {
      const onValueChange = vi.fn();
      const listRef = vi.fn();
      const itemsWithContent = [
        { ...items[0], content: "Overview content" },
        { ...items[1], content: "Activity content" },
      ];

      render(
        <Tabs
          aria-label="Project sections"
          items={itemsWithContent}
          listRef={listRef}
          onValueChange={onValueChange}
          orientation={orientation}
          value="overview"
        />,
      );

      const tabList = screen.getByRole("tablist", { name: "Project sections" });
      const scrollArea = tabList.closest(
        `.dn-base-ui-scroll-area-${orientation}`,
      );
      expect(scrollArea).not.toBeNull();
      expect(scrollArea?.contains(screen.getByRole("tabpanel"))).toBe(false);
      expect(listRef).toHaveBeenCalledWith(tabList);

      const viewport = tabList.closest(".dn-base-ui-scroll-area-viewport")!;
      Object.defineProperties(viewport, {
        clientHeight: { configurable: true, value: 100 },
        clientWidth: { configurable: true, value: 100 },
        getAnimations: { configurable: true, value: () => [] },
        scrollHeight: {
          configurable: true,
          value: orientation === "vertical" ? 200 : 100,
        },
        scrollWidth: {
          configurable: true,
          value: orientation === "horizontal" ? 200 : 100,
        },
      });
      fireEvent.scroll(viewport);
      const axis = orientation === "horizontal" ? "x" : "y";
      await waitFor(() => {
        expect(scrollArea?.hasAttribute(`data-overflow-${axis}-end`)).toBe(
          true,
        );
      });
      expect(
        scrollArea?.querySelector(".dn-base-ui-scroll-area-scrollbar"),
      ).toBeNull();

      const overview = screen.getByRole("tab", { name: "Overview" });
      overview.focus();
      fireEvent.keyDown(overview, {
        key: orientation === "horizontal" ? "ArrowRight" : "ArrowDown",
      });
      await waitFor(() => {
        expect(document.activeElement).toBe(
          screen.getByRole("tab", { name: "Activity" }),
        );
      });
    },
  );

  it("uses title weight for plain labels and preserves custom content", () => {
    render(
      <>
        <style>{tabsStyles}</style>
        <Tabs
          items={[
            { id: "overview", label: "Overview" },
            {
              id: "activity",
              label: <span style={{ fontWeight: 300 }}>Activity</span>,
              childrenEnd: <span>Badge</span>,
            },
          ]}
          value="overview"
        />
      </>,
    );

    expect(getComputedStyle(screen.getByText("Overview")).fontWeight).toBe(
      "var(--dn-size-current-title-font-weight)",
    );
    expect(getComputedStyle(screen.getByText("Activity")).fontWeight).toBe(
      "300",
    );
    expect(
      getComputedStyle(screen.getByText("Badge").parentElement!).fontWeight,
    ).not.toBe("var(--dn-size-current-title-font-weight)");
  });

  it("renders tab start content, labels, and end content in order", () => {
    render(
      <Tabs
        aria-label="Project sections"
        items={[
          {
            id: "overview",
            label: "Overview",
            childrenStart: <span data-testid="overview-start">Start</span>,
            childrenEnd: <span data-testid="overview-end">End</span>,
          },
          {
            id: "activity",
            label: "Activity",
            childrenStart: <span data-testid="activity-start">Status</span>,
          },
          {
            id: "settings",
            label: "Settings",
            childrenEnd: <span data-testid="settings-end">Close</span>,
          },
        ]}
        value="overview"
      />,
    );

    expect(
      screen.getByRole("tab", { name: "Start Overview End" }).textContent,
    ).toBe("StartOverviewEnd");
    expect(
      screen.getByRole("tab", { name: "Status Activity" }).textContent,
    ).toBe("StatusActivity");
    expect(
      screen.getByRole("tab", { name: "Settings Close" }).textContent,
    ).toBe("SettingsClose");
  });

  it.each(["button", "block", "underline", "well"] as const)(
    "keeps the %s list flush while padding only its tab controls",
    (tabStyle) => {
      const style = document.createElement("style");
      style.textContent = tabsStyles;
      document.head.append(style);
      try {
        const { rerender } = render(
          <View padding="none">
            <Tabs items={items} tabStyle={tabStyle} value="overview" />
          </View>,
        );
        for (const tab of screen.getAllByRole("tab")) {
          expect(tab.getAttribute("data-dn-padding")).toBe("md");
        }
        for (const orientation of ["horizontal", "vertical"] as const) {
          for (const padding of ["none", "sm", "md", "lg"] as const) {
            rerender(
              <View padding="lg">
                <Tabs
                  items={items}
                  orientation={orientation}
                  padding={padding}
                  tabStyle={tabStyle}
                  value="overview"
                />
              </View>,
            );
            const list = screen.getByRole("tablist");
            expect(getComputedStyle(list).padding).toBe("0px");
            expect(list.hasAttribute("data-dn-padding")).toBe(false);
            for (const tab of screen.getAllByRole("tab")) {
              expect(tab.getAttribute("data-dn-padding")).toBe(padding);
            }
          }
        }
      } finally {
        style.remove();
      }
    },
  );

  it.each(["horizontal", "vertical"] as const)(
    "wraps only the %s list region while keeping panels outside",
    (orientation) => {
      const style = document.createElement("style");
      style.textContent = tabsStyles;
      document.head.append(style);
      const listRef = { current: null as HTMLDivElement | null };
      const contentItems = [
        { ...items[0], content: <p>Overview content</p> },
        { ...items[1], content: <p>Activity content</p> },
      ];
      try {
        const { rerender } = render(
          <Tabs items={contentItems} value="overview" />,
        );
        for (const scrollable of [true, false]) {
          rerender(
            <Tabs
              items={contentItems}
              listRef={listRef}
              listWrapper={(list) => (
                <View padding="lg" height="full" data-testid="list-wrapper">
                  {list}
                </View>
              )}
              orientation={orientation}
              scrollable={scrollable}
              value="overview"
            />,
          );
          const wrapper = screen.getByTestId("list-wrapper");
          const list = screen.getByRole("tablist");
          expect(wrapper.contains(list)).toBe(true);
          expect(listRef.current).toBe(list);
          expect(wrapper.contains(screen.getByRole("tabpanel"))).toBe(false);
          expect(getComputedStyle(list).padding).toBe("0px");
          for (const tab of screen.getAllByRole("tab")) {
            expect(tab.getAttribute("data-dn-padding")).toBe("md");
          }
          const region = wrapper.parentElement!;
          expect(getComputedStyle(region).gridColumn).toBe("1");
          expect(getComputedStyle(region).gridRow).toBe("1");
          expect(Boolean(list.closest(".dn-base-ui-tabs-scroll-area"))).toBe(
            scrollable,
          );
          if (orientation === "vertical") {
            expect(getComputedStyle(region).height).toBe("100%");
          }
        }
      } finally {
        style.remove();
      }
    },
  );

  it("keeps tab padding separate from panels and Close", () => {
    render(
      <Tabs
        items={[
          {
            id: "overview",
            label: "Overview",
            content: <Button>Panel action</Button>,
            dismissable: true,
          },
        ]}
        padding="none"
        value="overview"
      />,
    );
    expect(
      screen
        .getByRole("tablist")
        .closest(".dn-base-ui-tabs")!
        .hasAttribute("data-dn-padding"),
    ).toBe(false);
    expect(screen.getByRole("tabpanel").hasAttribute("data-dn-padding")).toBe(
      false,
    );
    for (const name of ["Panel action", "Close"]) {
      expect(
        screen.getByRole("button", { name }).getAttribute("data-dn-padding"),
      ).toBe("md");
    }
  });

  it("gives only the selected block tab its parent depth", () => {
    const { rerender } = render(
      <Tabs
        aria-label="Project sections"
        items={items}
        tabStyle="block"
        value="overview"
      />,
    );

    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-depth"),
    ).toBe("0");
    expect(
      screen
        .getByRole("tab", { name: "Activity" })
        .getAttribute("data-dn-depth"),
    ).toBeNull();

    rerender(
      <Tabs
        aria-label="Project sections"
        depth={2}
        items={items}
        tabStyle="block"
        value="overview"
      />,
    );

    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-depth"),
    ).toBe("2");
    expect(
      screen
        .getByRole("tab", { name: "Activity" })
        .getAttribute("data-dn-depth"),
    ).toBeNull();
  });

  it("maps every public tab style to its private marker and radius", () => {
    const { rerender } = render(
      <Tabs aria-label="Project sections" items={items} value="overview" />,
    );

    expect(screen.getByRole("tablist").getAttribute("data-dn-tabs-style")).toBe(
      "button",
    );
    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-radius"),
    ).toBe("sm");

    rerender(
      <Tabs
        aria-label="Project sections"
        items={items}
        tabStyle="block"
        value="overview"
      />,
    );
    expect(screen.getByRole("tablist").getAttribute("data-dn-tabs-style")).toBe(
      "block",
    );
    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-radius"),
    ).toBe("none");

    rerender(
      <Tabs
        aria-label="Project sections"
        items={items}
        tabStyle="underline"
        value="overview"
      />,
    );
    expect(screen.getByRole("tablist").getAttribute("data-dn-tabs-style")).toBe(
      "underline",
    );
    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-radius"),
    ).toBe("none");
  });

  it("places vertical tab panels beside the list without changing document tabs", () => {
    const itemsWithContent = [
      { id: "overview", label: "Overview", content: "Overview content" },
      { id: "activity", label: "Activity", content: "Activity content" },
    ];
    const { rerender } = render(
      <Tabs
        aria-label="Project sections"
        items={itemsWithContent}
        orientation="vertical"
        value="overview"
      />,
    );

    const root = screen.getByRole("tablist").closest(".dn-base-ui-tabs");
    const panel = screen.getByRole("tabpanel");

    expect(root?.classList.contains("dn-base-ui-tabs-vertical")).toBe(true);
    expect(root?.classList.contains("dn-base-ui-tabs-with-content")).toBe(true);
    expect(root?.hasAttribute("data-dn-gap")).toBe(false);
    expect(panel.classList.contains("dn-base-ui-tabs-panel")).toBe(true);
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-with-content:not\(\[data-dn-gap\]\)\s*\{[^}]*gap:\s*var\(--dn-size-current-gap\);/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-with-content\s*\{[^}]*display:\s*grid;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-with-content\s*>\s*:is\(\s*\.dn-base-ui-tabs-list,\s*\.dn-base-ui-tabs-scroll-area,\s*\.dn-base-ui-tabs-list-wrapper\s*\)\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*1;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-with-content\s+\.dn-base-ui-tabs-panel\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*2;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs\.dn-base-ui-tabs-vertical\.dn-base-ui-tabs-with-content\s*\{[^}]*grid-template-columns:\s*auto minmax\(0, 1fr\);[^}]*min-width:\s*0;[^}]*width:\s*100%;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs\.dn-base-ui-tabs-vertical\.dn-base-ui-tabs-with-content\s*>\s*:is\(\s*\.dn-base-ui-tabs-list,\s*\.dn-base-ui-tabs-scroll-area,\s*\.dn-base-ui-tabs-list-wrapper\s*\)\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*1;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs\.dn-base-ui-tabs-vertical\.dn-base-ui-tabs-with-content\s*\.dn-base-ui-tabs-panel\s*\{[^}]*grid-column:\s*2;[^}]*grid-row:\s*1;/s,
    );

    rerender(
      <Tabs
        aria-label="Project sections"
        gap="md"
        items={itemsWithContent}
        orientation="vertical"
        value="overview"
      />,
    );

    expect(root?.getAttribute("data-dn-gap")).toBe("md");
    expect(screen.getByRole("tablist").getAttribute("data-dn-gap")).toBe("md");

    rerender(
      <Tabs
        aria-label="Project sections"
        items={items}
        orientation="vertical"
        value="overview"
      />,
    );

    expect(root?.classList.contains("dn-base-ui-tabs-vertical")).toBe(true);
    expect(root?.classList.contains("dn-base-ui-tabs-with-content")).toBe(
      false,
    );

    rerender(
      <Tabs
        aria-label="Project sections"
        items={itemsWithContent}
        value="overview"
      />,
    );

    expect(root?.classList.contains("dn-base-ui-tabs-vertical")).toBe(false);
  });
});
