import * as React from "react";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ToggleGroup } from "../../index";

const items = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month", disabled: true },
];

describe("ToggleGroup", () => {
  it("renders item labels, selection, and disabled states", () => {
    render(<ToggleGroup items={items} value={["day"]} />);

    expect(
      screen.getByRole("button", { name: "Day" }).getAttribute("aria-pressed"),
    ).toBe("true");
    expect(
      screen.getByRole("button", { name: "Week" }).getAttribute("aria-pressed"),
    ).toBe("false");
    expect(
      screen.getByRole("button", { name: "Month" }).hasAttribute("disabled"),
    ).toBe(true);
  });

  it("supports accessible names for custom item content", () => {
    render(
      <ToggleGroup
        items={[
          {
            value: "grid",
            label: <svg aria-hidden="true" />,
            "aria-label": "Grid view",
          },
        ]}
      />,
    );

    expect(screen.getByRole("button", { name: "Grid view" })).toBeDefined();
  });

  it("reports array values for single selection and deselection", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <ToggleGroup
        items={items}
        value={["day"]}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Week" }));
    expect(onValueChange.mock.calls[0][0]).toEqual(["week"]);

    rerender(
      <ToggleGroup
        items={items}
        value={["week"]}
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Week" }));
    expect(onValueChange.mock.calls[1][0]).toEqual([]);
  });

  it("keeps multiple selection and disabled-item behavior", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        items={items}
        multiple
        value={["day"]}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Month" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Week" }));
    expect(onValueChange.mock.calls[0][0]).toEqual(["day", "week"]);
  });

  it("preserves keyboard navigation and group disabling", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <ToggleGroup items={items} value={["day"]} orientation="vertical" />,
    );
    const day = screen.getByRole("button", { name: "Day" });
    day.focus();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Week" }),
    );

    rerender(<ToggleGroup items={items} value={["day"]} disabled />);
    expect(
      screen
        .getAllByRole("button")
        .every((button) => button.hasAttribute("disabled")),
    ).toBe(true);
  });

  it("uses a padding-free View with shared presentation", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <ToggleGroup
        ref={ref}
        items={items}
        size="xs"
        emphasis="outline"
        orientation="vertical"
        aria-label="Range"
        className="custom-group"
      />,
    );

    const group = screen.getByRole("group", { name: "Range" });
    expect(ref.current).toBe(group);
    expect(group.classList.contains("custom-group")).toBe(true);
    expect(group.getAttribute("data-dn-layout")).toBe("flex");
    expect(group.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(group.getAttribute("data-dn-padding")).toBe("false");
    expect(group.getAttribute("data-dn-size")).toBe("xs");
    expect(group.getAttribute("data-dn-emphasis")).toBe("outline");
    expect(group.style.gap).toBe("");
    for (const button of screen.getAllByRole("button")) {
      expect(button.getAttribute("data-dn-emphasis")).toBe("outline");
      expect(button.hasAttribute("data-dn-size")).toBe(false);
    }
  });
  it("uses inherited emphasis for outline overlap and explicit overrides", () => {
    const styles = readFileSync(
      "src/react/components/ToggleGroup/ToggleGroup.css",
      "utf8",
    );
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.append(style);
    try {
      const { rerender } = render(
        <div data-dn-emphasis="outline">
          <ToggleGroup items={items} />
        </div>,
      );
      const group = screen.getByRole("group");
      expect(group.hasAttribute("data-dn-emphasis")).toBe(false);
      expect(
        getComputedStyle(group.parentElement!).getPropertyValue(
          "--dn-toggle-group-overlap",
        ),
      ).toBe("-1px");
      rerender(
        <div data-dn-emphasis="outline">
          <ToggleGroup items={items} emphasis="primary" />
        </div>,
      );
      expect(
        getComputedStyle(screen.getByRole("group")).getPropertyValue(
          "--dn-toggle-group-overlap",
        ),
      ).toBe("0px");
      expect(styles).toContain(
        "margin-inline-start: var(--dn-toggle-group-overlap, 0px)",
      );
      expect(styles).toContain(
        "margin-block-start: var(--dn-toggle-group-overlap, 0px)",
      );
    } finally {
      style.remove();
    }
  });
});
