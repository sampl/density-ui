import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./index";

describe("Checkbox", () => {
  it("renders controlled Checkbox state", async () => {
    const user = userEvent.setup();
    const onCheckboxChange = vi.fn();

    render(
      <Checkbox
        checked={true}
        label="Enable review"
        onCheckedChange={onCheckboxChange}
      />,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Enable review" });

    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    expect(checkbox.hasAttribute("data-dn-presentation")).toBe(false);
    expect(checkbox.querySelector(".dn-base-ui-checkbox-control")).toBeTruthy();
    expect(
      checkbox.querySelector(".dn-base-ui-checkbox-indicator svg"),
    ).toBeTruthy();
    expect(
      screen.getByText("Enable review").getAttribute("data-dn-presentation"),
    ).toBe("label");

    await user.tab();

    expect(document.activeElement).toBe(checkbox);

    await user.click(checkbox);

    expect(onCheckboxChange).toHaveBeenCalledTimes(1);
  });

  it("allows the default checkmark icon to be overridden", () => {
    render(
      <Checkbox
        checked
        indicator={<span>Selected</span>}
        aria-label="Option"
      />,
    );

    expect(screen.getByText("Selected")).toBeTruthy();
  });
});
