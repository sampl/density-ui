import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox } from "./index";
import { densityItems } from "./test/componentFixtures";

describe("Combobox", () => {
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

    await user.click(comfortableOption);

    expect(onValueChange).toHaveBeenCalledWith(
      { label: "Comfortable", value: "comfortable" },
      expect.objectContaining({ reason: "item-press" }),
    );

    await user.clear(input);
    await user.type(input, "missing");

    expect(await screen.findByText("No density found")).toBeTruthy();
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
});
