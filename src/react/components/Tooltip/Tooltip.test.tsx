import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { setDensityDebugMode, Tooltip } from "../../index";

describe("Tooltip", () => {
  it("colors the popup text and outline in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Tooltip/Tooltip.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <Tooltip
          open
          content="More information"
          trigger={<span>Details</span>}
        />,
      );
      const popup = screen
        .getByText("More information")
        .closest(".dn-base-ui-tooltip-popup")!;
      const appearance = () => [
        getComputedStyle(popup).color,
        getComputedStyle(popup).outline,
      ];
      const normal = appearance();
      const color = "var(--dn-color-debug)";

      setDensityDebugMode(true);
      expect(appearance()).toEqual([color, `1px solid ${color}`]);

      setDensityDebugMode(false);
      expect(appearance()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("uses compact padding on the popup by default", async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="More information" trigger={<span>Details</span>} />,
    );

    const trigger = screen.getByText("Details");
    expect(trigger.tagName).toBe("SPAN");
    expect(trigger.getAttribute("class")).toBeNull();
    await user.hover(trigger);

    expect(
      (await screen.findByText("More information"))
        .closest(".dn-base-ui-tooltip-popup")
        ?.getAttribute("data-dn-padding"),
    ).toBeNull();
    expect(
      (await screen.findByText("More information"))
        .closest(".dn-base-ui-tooltip-popup")
        ?.getAttribute("data-dn-depth"),
    ).toBeNull();
  });

  it("uses a small radius by default and accepts shared radius values", async () => {
    const user = userEvent.setup();

    const { rerender } = render(
      <Tooltip
        open
        content="More information"
        trigger={<span>Details</span>}
      />,
    );

    await user.hover(screen.getByText("Details"));
    expect(
      (await screen.findByText("More information")).getAttribute(
        "data-dn-radius",
      ),
    ).toBe("sm");
    rerender(
      <Tooltip
        open
        radius="full"
        content="More information"
        trigger={<span>Details</span>}
      />,
    );
    expect(
      screen.getByText("More information").getAttribute("data-dn-radius"),
    ).toBe("full");
  });

  it("owns a fixed theme-aware popup surface without depth", () => {
    const tooltipStyles = readFileSync(
      "./src/react/components/Tooltip/Tooltip.css",
      "utf8",
    );

    expect(tooltipStyles).toMatch(
      /\.dn-base-ui-tooltip-popup\s*\{[^}]*background:\s*var\(--dn-color-surface-hover\);[^}]*color:\s*var\(--dn-color-text\);/s,
    );
    expect(tooltipStyles).toMatch(
      /\.dn-base-ui-tooltip-arrow\s*\{[^}]*fill:\s*var\(--dn-color-surface-hover\);/s,
    );
  });

  it("uses typography one step below the surrounding size scope", () => {
    const tooltipStyles = readFileSync(
      "./src/react/components/Tooltip/Tooltip.css",
      "utf8",
    );

    expect(tooltipStyles).toMatch(
      /\.dn-base-ui-tooltip-popup\s*\{[^}]*font-size:\s*var\(--dn-size-step-down-font\);[^}]*line-height:\s*var\(--dn-size-step-down-line\);/s,
    );
  });
});
