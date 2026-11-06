import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "../../index";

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
    expect(checkbox.hasAttribute("data-dn-clickable")).toBe(false);
    expect(checkbox.querySelector(".dn-base-ui-checkbox-control")).toBeTruthy();
    expect(
      checkbox.querySelector(".dn-base-ui-checkbox-indicator svg"),
    ).toBeTruthy();
    await user.tab();

    expect(document.activeElement).toBe(checkbox);

    await user.click(checkbox);

    expect(onCheckboxChange).toHaveBeenCalledTimes(1);
  });
});

it("announces and displays partial selection with a dash", () => {
  render(<Checkbox aria-label="Select all" checked={false} indeterminate />);
  const checkbox = screen.getByRole("checkbox", { name: "Select all" });
  expect(checkbox.getAttribute("aria-checked")).toBe("mixed");
  expect(
    checkbox.querySelector(".dn-base-ui-checkbox-indicator")?.textContent,
  ).toBe("−");
  expect(
    checkbox.querySelector(".dn-base-ui-checkbox-indicator svg"),
  ).toBeNull();
});
