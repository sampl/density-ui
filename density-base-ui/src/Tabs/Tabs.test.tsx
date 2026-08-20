import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { Tabs } from "../index";

const items = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
];

const tabsStyles = readFileSync("./src/Tabs/Tabs.css", "utf8");

describe("Tabs", () => {
  it("keeps physical tab wrappers flush by default and forwards explicit padding", () => {
    const { rerender } = render(
      <Tabs
        aria-label="Project sections"
        items={items}
        tabStyle="physical-tab"
        value="overview"
      />,
    );

    const tabList = screen.getByRole("tablist");

    expect(tabList.getAttribute("data-dn-presentation")).toBe("physical-tabs");
    expect(tabList.hasAttribute("data-dn-padding")).toBe(false);
    expect((tabList as HTMLElement).style.padding).toBe("");
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-list\s*\{[^}]*width:\s*100%;/s,
    );

    rerender(
      <Tabs
        aria-label="Project sections"
        items={items}
        padding="md"
        tabStyle="physical-tab"
        value="overview"
      />,
    );

    expect(screen.getByRole("tablist").getAttribute("data-dn-padding")).toBe(
      "md",
    );
  });

  it("gives only the selected physical tab its parent depth", () => {
    const { rerender } = render(
      <Tabs
        aria-label="Project sections"
        items={items}
        tabStyle="physical-tab"
        value="overview"
      />,
    );

    expect(
      screen.getByRole("tab", { name: "Overview" }).getAttribute("data-dn-depth"),
    ).toBe("1");
    expect(
      screen.getByRole("tab", { name: "Activity" }).getAttribute("data-dn-depth"),
    ).toBeNull();

    rerender(
      <Tabs
        aria-label="Project sections"
        depth="4"
        items={items}
        tabStyle="physical-tab"
        value="overview"
      />,
    );

    expect(
      screen.getByRole("tab", { name: "Overview" }).getAttribute("data-dn-depth"),
    ).toBe("4");
    expect(
      screen.getByRole("tab", { name: "Activity" }).getAttribute("data-dn-depth"),
    ).toBeNull();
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

    const root = screen.getByRole("tablist").parentElement;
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
      /\.dn-base-ui-tabs-with-content\s+\.dn-base-ui-tabs-list\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*1;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs-with-content\s+\.dn-base-ui-tabs-panel\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*2;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs\.dn-base-ui-tabs-vertical\.dn-base-ui-tabs-with-content\s*\{[^}]*grid-template-columns:\s*auto minmax\(0, 1fr\);[^}]*min-width:\s*0;[^}]*width:\s*100%;/s,
    );
    expect(tabsStyles).toMatch(
      /\.dn-base-ui-tabs\.dn-base-ui-tabs-vertical\.dn-base-ui-tabs-with-content\s*\.dn-base-ui-tabs-list\s*\{[^}]*grid-column:\s*1;[^}]*grid-row:\s*1;/s,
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
