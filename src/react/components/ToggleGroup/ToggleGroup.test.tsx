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
        appearance="outline"
        emphasis="primary"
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
    expect(group.getAttribute("data-dn-padding")).toBe("none");
    expect(group.getAttribute("data-dn-size")).toBe("xs");
    expect(group.getAttribute("data-dn-appearance")).toBe("outline");
    expect(group.style.gap).toBe("");
    for (const button of screen.getAllByRole("button")) {
      expect(button.getAttribute("data-dn-appearance")).toBe("outline");
      expect(button.hasAttribute("data-dn-size")).toBe(false);
    }
  });
  it("applies local appearance and emphasis to every toggle", () => {
    render(
      <ToggleGroup
        appearance="outline"
        emphasis="tertiary"
        items={items}
        value={["day"]}
      />,
    );

    const group = screen.getByRole("group");
    expect(group.getAttribute("data-dn-appearance")).toBe("outline");
    for (const button of screen.getAllByRole("button")) {
      expect(button.getAttribute("data-dn-appearance")).toBe("outline");
      expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
    }
    expect(
      screen.getByRole("button", { name: "Day", pressed: true }),
    ).toBeDefined();
    expect(
      screen.getByRole("button", { name: "Week", pressed: false }),
    ).toBeDefined();
  });

  it("can give every toggle square proportions", () => {
    const { rerender } = render(<ToggleGroup items={items} square />);
    const buttons = screen.getAllByRole("button");
    expect(
      buttons.every((button) => button.hasAttribute("data-dn-toggle-square")),
    ).toBe(true);
    rerender(<ToggleGroup items={items} />);
    expect(
      buttons.some((button) => button.hasAttribute("data-dn-toggle-square")),
    ).toBe(false);
  });

  it("uses each item's emphasis when supplied and the group emphasis otherwise", () => {
    render(
      <ToggleGroup
        emphasis="tertiary"
        items={[
          { value: "day", label: "Day", emphasis: "secondary" },
          items[1],
        ]}
      />,
    );
    expect(
      screen
        .getByRole("button", { name: "Day" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
    expect(
      screen
        .getByRole("button", { name: "Week" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
  });

  it("joins outline borders only with a local outline appearance", () => {
    const styles = readFileSync(
      "src/react/components/ToggleGroup/ToggleGroup.css",
      "utf8",
    );
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.append(style);
    try {
      const { rerender } = render(
        <div data-dn-appearance="outline" data-dn-emphasis="primary">
          <ToggleGroup items={items} />
        </div>,
      );
      const group = screen.getByRole("group");
      expect(group.hasAttribute("data-dn-emphasis")).toBe(false);
      expect(getComputedStyle(screen.getByRole("group")).gap).toBe("1px");
      expect(
        getComputedStyle(screen.getByRole("button", { name: "Week" }))
          .marginInlineStart,
      ).toBe("");

      rerender(<ToggleGroup items={items} appearance="outline" />);
      expect(
        getComputedStyle(screen.getByRole("button", { name: "Week" }))
          .marginInlineStart,
      ).toBe("-1px");

      rerender(
        <ToggleGroup
          items={items}
          appearance="outline"
          orientation="vertical"
        />,
      );
      expect(
        getComputedStyle(screen.getByRole("button", { name: "Week" }))
          .marginBlockStart,
      ).toBe("-1px");
    } finally {
      style.remove();
    }
  });
});
