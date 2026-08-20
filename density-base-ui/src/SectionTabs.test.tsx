import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { SectionTabs } from "./index";

const sectionTabsStyles = readFileSync("./src/SectionTabs.css", "utf8");

describe("SectionTabs", () => {
  it("renders SectionTabs and changes the active panel", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    function ControlledSectionTabs() {
      const [value, setValue] = React.useState("overview");

      return (
        <SectionTabs
          value={value}
          onValueChange={(nextValue, eventDetails) => {
            onValueChange(nextValue, eventDetails);
            setValue(nextValue);
          }}
          emphasis="primary"
          padding="md"
          items={[
            { id: "overview", label: "Overview", content: "Overview panel" },
            { id: "activity", label: "Activity", content: "Activity panel" },
          ]}
        />
      );
    }

    render(<ControlledSectionTabs />);

    const overview = screen.getByRole("tab", { name: "Overview" });
    const activity = screen.getByRole("tab", { name: "Activity" });
    expect(overview.getAttribute("aria-selected")).toBe("true");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(overview.getAttribute("data-dn-presentation")).toBe("button");
    expect(overview.getAttribute("data-selected")).toBe("");
    expect(screen.getByRole("tablist").getAttribute("data-dn-padding")).toBe(
      "md",
    );
    expect(overview.className).toContain("dn-base-ui-section-tabs-tab");
    expect(overview.className).not.toContain("dn-base-ui-list-item");
    expect(activity.getAttribute("data-dn-emphasis")).toBe("ghost-secondary");
    expect(screen.getByText("Overview panel")).toBeTruthy();

    await user.click(activity);

    expect(onValueChange).toHaveBeenCalledWith(
      "activity",
      expect.objectContaining({ reason: "none" }),
    );
    expect(screen.getByText("Activity panel")).toBeTruthy();
    expect(activity.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("ghost-secondary");
  });

  it("uses the requested shared tab presentation", () => {
    render(
      <SectionTabs
        value="overview"
        tabStyle="physical-tab"
        items={[
          { id: "overview", label: "Overview", content: "Overview panel" },
          { id: "activity", label: "Activity", content: "Activity panel" },
        ]}
      />,
    );

    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("data-dn-presentation"),
    ).toBe("physical-tab");
  });

  it("uses a label-only tab layout that hugs its content", () => {
    render(
      <SectionTabs
        value="overview"
        items={[
          { id: "overview", label: "Overview", content: "Overview panel" },
          { id: "activity", label: "Activity", content: "Activity panel" },
        ]}
      />,
    );

    expect(screen.getByText("Overview").className).toBe(
      "dn-base-ui-section-tabs-label",
    );
    expect(sectionTabsStyles).toMatch(
      /\.dn-base-ui-section-tabs-tab\s*\{[^}]*display:\s*inline-flex;[^}]*width:\s*fit-content;/s,
    );
  });
});
