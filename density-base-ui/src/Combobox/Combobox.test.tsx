import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox } from "../index";
import { densityItems } from "../test/componentFixtures";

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

    expect(screen.getByRole("combobox")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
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
    const comfortableOption = await screen.findByRole("option", {
      name: "Comfortable",
    });
    expect(
      comfortableOption
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-presentation"),
    ).toBe("overlay");
    expect(
      comfortableOption
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-padding"),
    ).toBe("sm");
    expect(comfortableOption.getAttribute("data-dn-presentation")).toBe(
      "button",
    );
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
        padding="none"
      />,
    );

    await user.type(screen.getByRole("combobox"), "compact");

    expect(
      (await screen.findByRole("option", { name: "Compact" }))
        .closest(".dn-base-ui-combobox-popup")
        ?.getAttribute("data-dn-padding"),
    ).toBe("none");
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
