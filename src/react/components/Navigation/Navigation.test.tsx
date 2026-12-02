import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navigation } from "../../index";

const navigationStyles = readFileSync(
  "./src/react/components/Navigation/Navigation.css",
  "utf8",
);

describe("Navigation", () => {
  it("renders horizontal navigation with controlled button items", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Navigation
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
    expect(navigation.hasAttribute("data-dn-depth")).toBe(false);
    expect(navigation.className).toBe("dn-base-ui-navigation");
    expect(navigation.style.width).toBe("");
    expect(overview.getAttribute("aria-current")).toBe("page");
    expect(overview.getAttribute("data-selected")).toBe("");
    expect(overview.getAttribute("data-dn-depth")).toBe("0");
    expect(overview.hasAttribute("data-dn-clickable")).toBe(true);
    expect(overview.getAttribute("data-dn-radius")).toBe("sm");
    expect(overview.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(activity.hasAttribute("data-selected")).toBe(false);
    expect(activity.hasAttribute("data-dn-clickable")).toBe(true);
    expect(activity.getAttribute("data-dn-emphasis")).toBe("primary");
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
      <Navigation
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

  it("passes its explicit size to every item control", () => {
    render(
      <Navigation
        activeId="overview"
        aria-label="Project navigation"
        items={[{ id: "overview", label: "Overview" }]}
        size="2xl"
      />,
    );

    expect(screen.getByRole("navigation").getAttribute("data-dn-size")).toBe(
      "2xl",
    );
    expect(
      screen
        .getByRole("button", { name: "Overview" })
        .getAttribute("data-dn-size"),
    ).toBe("2xl");
  });

  it.each(["none", "lg"] as const)(
    "preserves an explicit %s gap independently of padding",
    (gap) => {
      render(
        <Navigation
          aria-label="Navigation spacing"
          activeId="overview"
          padding="none"
          gap={gap}
          items={[{ id: "overview", label: "Overview" }]}
        />,
      );
      expect(screen.getByRole("list").getAttribute("data-dn-gap")).toBe(gap);
      expect(
        screen
          .getByRole("button", { name: "Overview" })
          .getAttribute("data-dn-padding"),
      ).toBe("none");
    },
  );

  it("uses theme-scaled horizontal gaps only when no explicit gap or physical tabs apply", () => {
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation\[data-dn-orientation="horizontal"\]\s*\.dn-base-ui-navigation-list:not\(\[data-dn-gap\]\):not\(\s*\[data-dn-navigation-variant="physical-tab"\]\s*\)\s*\{\s*gap:\s*var\(--dn-padding-2\);\s*\}/s,
    );
  });

  it("uses the requested shared tab presentation", () => {
    render(
      <Navigation
        activeId="overview"
        aria-label="Project navigation"
        depth={2}
        variant="physical-tab"
        items={[
          { id: "overview", label: "Overview" },
          { id: "activity", label: "Activity" },
        ]}
      />,
    );

    const overview = screen.getByRole("button", { name: "Overview" });
    const activity = screen.getByRole("button", { name: "Activity" });
    expect(overview.getAttribute("data-dn-depth")).toBe("2");
    expect(activity.hasAttribute("data-dn-depth")).toBe(false);
    expect(
      screen.getByRole("list").getAttribute("data-dn-navigation-variant"),
    ).toBe("physical-tab");
    expect(screen.getByRole("list").hasAttribute("data-dn-gap")).toBe(false);
  });

  it("only adds grid columns and gaps for supplied item slots", () => {
    render(
      <Navigation
        activeId="label"
        aria-label="Slot-aware navigation"
        items={[
          { id: "label", label: "Label" },
          { id: "start", label: "Start", childrenStart: "S" },
          { id: "end", label: "End", childrenEnd: "E" },
          {
            id: "both",
            label: "Both",
            childrenStart: "S",
            childrenEnd: "E",
          },
        ]}
      />,
    );

    expect(screen.getByRole("button", { name: "Label" }).className).toBe(
      "dn-base-ui-navigation-control",
    );
    expect(screen.getByRole("button", { name: "S Start" }).className).toBe(
      "dn-base-ui-navigation-control dn-base-ui-navigation-control-has-start",
    );
    expect(screen.getByRole("button", { name: "End E" }).className).toBe(
      "dn-base-ui-navigation-control dn-base-ui-navigation-control-has-end",
    );
    expect(screen.getByRole("button", { name: "S Both E" }).className).toBe(
      "dn-base-ui-navigation-control dn-base-ui-navigation-control-has-start dn-base-ui-navigation-control-has-end",
    );
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation-control\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\);[^}]*\}/s,
    );
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation\[data-dn-orientation="vertical"\]\s*\.dn-base-ui-navigation-list\s*\{[^}]*width:\s*100%;[^}]*flex-direction:\s*column;[^}]*align-items:\s*stretch;[^}]*\}/s,
    );
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation\[data-dn-orientation="vertical"\]\s*\.dn-base-ui-navigation-list:not\(\[data-dn-gap\]\):not\(\s*\[data-dn-navigation-variant="physical-tab"\]\s*\)\s*\{[^}]*gap:\s*var\(--dn-padding-3\);[^}]*\}/s,
    );
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation\[data-dn-orientation="vertical"\]\s*\{[^}]*width:\s*100%;[^}]*\}/s,
    );
    expect(navigationStyles).toMatch(
      /\.dn-base-ui-navigation\[data-dn-orientation="vertical"\]\s*\.dn-base-ui-navigation-control\s*\{[^}]*width:\s*100%;[^}]*\}/s,
    );
    expect(navigationStyles).not.toMatch(
      /\.dn-base-ui-navigation-control\[aria-current="page"\]\s*\{[^}]*font-weight:/s,
    );
    expect(navigationStyles).not.toMatch(
      /\.dn-base-ui-navigation-control\s*\{[^}]*color:/s,
    );
  });
});
