import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "./index";

describe("Tabs", () => {
  it("keeps Tabs controlled and reports tab changes", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();

      render(
        <Tabs
          value="overview"
          onValueChange={onValueChange}
          density-emphasis="primary"
          items={[
            { id: "overview", label: "Overview", content: "Overview panel" },
            { id: "activity", label: "Activity", content: "Activity panel" },
          ]}
        />,
      );

      const overview = screen.getByRole("tab", { name: "Overview" });
      const activity = screen.getByRole("tab", { name: "Activity" });
      expect(overview.getAttribute("aria-selected")).toBe("true");
      expect(overview.getAttribute("data-dn-emphasis")).toBe("primary");
      expect(overview.getAttribute("data-dn-presentation")).toBe("button");
      expect(activity.getAttribute("data-dn-emphasis")).toBe("ghost");
      expect(screen.getByText("Overview panel")).toBeTruthy();

      await user.click(activity);

      expect(onValueChange).toHaveBeenCalledWith(
        "activity",
        expect.objectContaining({ reason: "none" }),
      );
      expect(screen.queryByText("Activity panel")).toBeNull();
    });
});
