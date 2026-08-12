import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PageNavigation } from "./index";

describe("PageNavigation", () => {
  it("renders horizontal navigation with controlled button items", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <PageNavigation
        activeId="overview"
        aria-label="Project navigation"
        items={[
          { id: "overview", label: "Overview" },
          { id: "activity", label: "Activity" },
          { id: "locked", label: "Locked", disabled: true },
        ]}
        onActiveIdChange={onActiveIdChange}
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Project navigation",
    });
    const overview = screen.getByRole("button", { name: "Overview" });
    const activity = screen.getByRole("button", { name: "Activity" });
    const locked = screen.getByRole("button", { name: "Locked" });

    expect(navigation.getAttribute("data-dn-orientation")).toBe("horizontal");
    expect(navigation.getAttribute("data-dn-depth")).toBe("1");
    expect(overview.getAttribute("aria-current")).toBe("page");
    expect(overview.getAttribute("data-selected")).toBe("");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(activity.hasAttribute("data-selected")).toBe(false);
    expect(activity.getAttribute("data-dn-emphasis")).toBe("ghost");
    expect(locked.hasAttribute("disabled")).toBe(true);
    expect(locked.getAttribute("aria-disabled")).toBe("true");

    await user.click(activity);
    await user.click(locked);

    expect(onActiveIdChange).toHaveBeenCalledWith("activity");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });

  it("renders vertical link navigation with adornments", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <PageNavigation
        activeId="traffic"
        aria-label="Dashboard sections"
        orientation="vertical"
        items={[
          {
            id: "traffic",
            href: "#traffic",
            label: "Traffic",
            childrenStart: <span aria-hidden="true">T</span>,
            childrenEnd: <span>Live</span>,
          },
          {
            id: "settings",
            href: "#settings",
            label: "Settings",
            disabled: true,
          },
        ]}
        onActiveIdChange={onActiveIdChange}
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Dashboard sections",
    });
    const traffic = screen.getByRole("link", { name: "Traffic Live" });
    const settings = screen.getByRole("link", { name: "Settings" });

    expect(navigation.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(traffic.getAttribute("href")).toBe("#traffic");
    expect(traffic.getAttribute("aria-current")).toBe("page");
    expect(traffic.textContent).toContain("T");
    expect(settings.getAttribute("aria-disabled")).toBe("true");
    expect(settings.getAttribute("tabindex")).toBe("-1");

    await user.click(traffic);
    await user.click(settings);

    expect(onActiveIdChange).toHaveBeenCalledWith("traffic");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });
});
