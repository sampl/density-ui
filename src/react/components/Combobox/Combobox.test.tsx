import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox } from "../../index";
import { densityItems } from "../../test/componentFixtures";

describe("Combobox", () => {
  it("renders without a manual dropdown button", () => {
    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value=""
        onValueChange={() => {}}
      />,
    );

    const combobox = screen.getByRole("combobox");

    expect(combobox).toBeTruthy();
    expect(combobox.className).toContain("dn-base-ui-combobox-input");
    expect(combobox.getAttribute("data-dn-emphasis")).toBeNull();
    expect(combobox.hasAttribute("data-dn-typable")).toBe(true);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("gives the portalled popup the same surface treatment as Select", () => {
    const styles = readFileSync(
      "./src/react/components/Combobox/Combobox.css",
      "utf8",
    );

    expect(styles).toMatch(
      /\.dn-base-ui-combobox-popup\s*\{[^}]*background:\s*var\(--dn-color-surface\)/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-combobox-popup\s*\{[^}]*color:\s*var\(--dn-color-text\)/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-combobox-popup\s*\{[^}]*font-family:\s*var\(--dn-font-family\)/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-combobox-popup\s*\{[^}]*padding:\s*calc\(\s*var\(--dn-size-current-height\)/s,
    );
  });

  it("filters Combobox options and calls onValueChange for an enabled option", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value=""
        onValueChange={onValueChange}
        emptyLabel="No density found"
      />,
    );

    const input = screen.getByRole("combobox");
    expect(input.getAttribute("placeholder")).toBe("Pick density");

    await user.type(input, "comfort");
    const emptyStatus = screen.getByRole("status");
    expect(emptyStatus.textContent).toBe("");
    expect(
      emptyStatus.querySelector(".dn-base-ui-combobox-empty-message"),
    ).toBeNull();

    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(
      comfortableOption
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-padding"),
    ).toBeNull();
    expect(comfortableOption.hasAttribute("data-dn-clickable")).toBe(true);
    expect(
      comfortableOption.classList.contains("dn-base-ui-combobox-item"),
    ).toBe(true);

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      { label: "Comfortable", value: "comfortable" },
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.clear(input);
    await user.type(input, "missing");

    expect(await screen.findByText("No density found")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("No density found");
    expect(
      screen
        .getByRole("status")
        .querySelector(".dn-base-ui-combobox-empty-message"),
    ).toBeTruthy();
  });

  it("does not call onValueChange for disabled options", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value=""
        onValueChange={onValueChange}
      />,
    );

    await user.type(screen.getByRole("combobox"), "disabled");

    const disabledOption = await screen.findByRole("option", {
      name: "Disabled",
    });
    expect(disabledOption.getAttribute("aria-disabled")).toBe("true");

    await user.click(disabledOption);

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("applies explicit padding to the popup", async () => {
    const user = userEvent.setup();

    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value=""
        padding={false}
      />,
    );

    await user.type(screen.getByRole("combobox"), "compact");

    expect(
      (await screen.findByRole("option", { name: "Compact" }))
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-padding"),
    ).toBe("false");
    expect(screen.getByRole("combobox").hasAttribute("data-dn-padding")).toBe(
      false,
    );
  });

  it("applies emphasis only to the input trigger", async () => {
    const user = userEvent.setup();

    render(
      <Combobox
        emphasis="primary"
        items={densityItems}
        value=""
        onValueChange={() => {}}
      />,
    );

    expect(screen.getByRole("combobox").getAttribute("data-dn-emphasis")).toBe(
      "primary",
    );
    await user.type(screen.getByRole("combobox"), "compact");
    expect(
      (await screen.findByRole("option", { name: "Compact" }))
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-emphasis"),
    ).toBeNull();
  });

  it("marks the selected option as an active ListItem", async () => {
    const user = userEvent.setup();

    render(
      <Combobox
        items={densityItems}
        placeholder="Pick density"
        value={densityItems[0]}
        onValueChange={() => {}}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    const compactOption = await screen.findByRole("option", {
      name: "Compact",
    });
    expect(compactOption.getAttribute("data-dn-active")).toBe("");
    expect(compactOption.textContent).toBe("Compact");
  });
});
