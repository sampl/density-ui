import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio, RadioGroup } from "./index";
import { densityItems } from "./test/componentFixtures";

describe("RadioGroup", () => {
  it("renders RadioGroup size, radio controls, and controlled changes", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <RadioGroup
        aria-label="Default density"
        size="sm"
        items={densityItems}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Default density" });
    const compact = screen.getByRole("radio", { name: "Compact" });
    const comfortable = screen.getByRole("radio", { name: "Comfortable" });

    expect(group.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.hasAttribute("data-dn-presentation")).toBe(false);
    expect(compact.querySelector(".dn-base-ui-radio-control")).toBeTruthy();
    const compactIndicator = compact.querySelector(
      ".dn-base-ui-radio-indicator",
    );

    expect(compactIndicator).toBeTruthy();
    expect(compactIndicator?.textContent).toBe("");
    expect(comfortable.querySelector(".dn-base-ui-radio-control")).toBeTruthy();
    expect(compact.getAttribute("aria-checked")).toBe("true");

    await user.tab();

    expect(document.activeElement).toBe(compact);

    await user.click(comfortable);

    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.any(Object),
    );
  });

  it("keeps Radio as a compatibility alias for RadioGroup", () => {
    render(
      <Radio
        aria-label="Alias density"
        items={densityItems}
        value="comfortable"
        onValueChange={() => {}}
      />,
    );

    expect(
      screen.getByRole("radiogroup", { name: "Alias density" }),
    ).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Comfortable" })).toBeTruthy();
  });
});
