import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "../../index";

describe("Switch", () => {
  it("renders controlled Switch state", async () => {
    const user = userEvent.setup();
    const onSwitchChange = vi.fn();

    render(
      <Switch
        checked={false}
        label="Publish"
        onCheckedChange={onSwitchChange}
      />,
    );

    const switchControl = screen.getByRole("switch", { name: "Publish" });

    expect(switchControl.getAttribute("aria-checked")).toBe("false");
    expect(switchControl.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(switchControl.hasAttribute("data-dn-clickable")).toBe(false);
    expect(
      switchControl.querySelector(".dn-base-ui-switch-track"),
    ).toBeTruthy();
    expect(
      switchControl.querySelector(".dn-base-ui-switch-thumb"),
    ).toBeTruthy();
    expect(
      switchControl.querySelector(".dn-base-ui-switch-thumb")?.textContent,
    ).toBe("");

    await user.click(switchControl);

    expect(onSwitchChange).toHaveBeenCalledTimes(1);
  });

  it("forwards emphasis and size to the root", () => {
    render(<Switch checked emphasis="outline" size="xl" />);

    const switchControl = screen.getByRole("switch");
    expect(switchControl.getAttribute("data-dn-emphasis")).toBe("outline");
    expect(switchControl.getAttribute("data-dn-size")).toBe("xl");
  });
});
