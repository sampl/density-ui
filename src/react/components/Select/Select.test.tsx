import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../../index";
import { densityItems } from "../../test/componentFixtures";

describe("Select", () => {
  it("renders Select value and calls onValueChange for enabled options", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Select
        items={densityItems}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.textContent).toContain("Compact");
    expect(trigger.hasAttribute("data-dn-clickable")).toBe(true);
    expect(trigger.querySelector("svg")).toBeTruthy();

    await user.click(trigger);
    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(comfortableOption.hasAttribute("data-dn-clickable")).toBe(true);
    expect(
      (
        await screen.findByRole("option", {
          name: "Compact",
        })
      ).getAttribute("data-dn-active"),
    ).toBe("");
    expect(screen.getByRole("option", { name: "Compact" }).textContent).toBe(
      "Compact",
    );

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.click(trigger);
    const disabledOption = await screen.findByRole("option", {
      name: "Disabled",
    });
    expect(disabledOption.getAttribute("aria-disabled")).toBe("true");

    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("keeps primary selected value inside the control", () => {
    render(<Select emphasis="primary" items={densityItems} value="compact" />);

    const title = screen
      .getByRole("combobox")
      .querySelector(".dn-base-ui-list-item-title");

    expect(title?.className).toContain("dn-base-ui-list-item-title");
  });

  it("allows the default Select caret icon to be overridden", () => {
    render(
      <Select
        items={densityItems}
        value="compact"
        onValueChange={() => {}}
        icon={<span>Custom</span>}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.querySelector("svg")).toBeNull();
    expect(screen.getByText("Custom").textContent).toBe("Custom");
  });

  it("uses the select foreground color for a contrasting chevron", () => {
    render(<Select items={densityItems} value="compact" />);

    expect(
      screen.getByRole("combobox").querySelector(".dn-base-ui-select-caret"),
    ).toBeTruthy();
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).toMatch(
      /\.dn-base-ui-select-icon\s*\{[^}]*color:\s*currentColor;[^}]*\}/s,
    );
  });

  it("forwards emphasis to the intrinsically sized trigger", () => {
    render(
      <Select
        emphasis="primary"
        items={densityItems}
        value="compact"
        onValueChange={() => {}}
      />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.className).toContain("dn-base-ui-select-trigger");
    expect(trigger.getAttribute("data-dn-emphasis")).toBe("primary");
  });

  it("gives each dropdown item its full ListItem content column", async () => {
    const user = userEvent.setup();

    render(<Select items={densityItems} value="compact" />);

    await user.click(screen.getByRole("combobox"));

    const option = await screen.findByRole("option", { name: "Comfortable" });
    expect(option.querySelector(".dn-base-ui-list-item-content")).toBeTruthy();
    expect(
      readFileSync("./src/react/components/Select/Select.css", "utf8"),
    ).not.toMatch(/\.dn-base-ui-select-item\s*\{[^}]*grid-template-columns/);
  });

  it("uses padded popup contents by default", async () => {
    const user = userEvent.setup();

    render(<Select items={densityItems} value="compact" />);

    await user.click(screen.getByRole("combobox"));
    const popup = (
      await screen.findByRole("option", { name: "Comfortable" })
    ).closest(".dn-base-ui-select-popup");

    expect(popup).not.toBeNull();
    expect(popup?.hasAttribute("data-dn-padding")).toBe(false);
  });

  it("applies padding only to the portalled popup at the resolved size", async () => {
    const user = userEvent.setup();

    render(
      <Select items={densityItems} padding={false} size="lg" value="compact" />,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger.hasAttribute("data-dn-padding")).toBe(false);

    await user.click(trigger);
    const popup = (
      await screen.findByRole("option", { name: "Comfortable" })
    ).closest(".dn-base-ui-select-popup");
    expect(popup?.getAttribute("data-dn-padding")).toBe("false");
    expect(popup?.getAttribute("data-dn-size")).toBe("lg");
  });
});
