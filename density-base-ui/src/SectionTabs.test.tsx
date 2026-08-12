import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { SectionTabs } from "./index";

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
    expect(overview.className).toContain("dn-base-ui-section-tabs-tab");
    expect(activity.getAttribute("data-dn-emphasis")).toBe("ghost");
    expect(screen.getByText("Overview panel")).toBeTruthy();

    await user.click(activity);

    expect(onValueChange).toHaveBeenCalledWith(
      "activity",
      expect.objectContaining({ reason: "none" }),
    );
    expect(screen.getByText("Activity panel")).toBeTruthy();
    expect(activity.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("ghost");
  });
});
