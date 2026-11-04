import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox, CheckboxGroup } from "../../index";
import { densityItems } from "../../test/componentFixtures";

describe("CheckboxGroup", () => {
  it("renders CheckboxGroup size and checkbox options", () => {
    render(
      <CheckboxGroup
        aria-label="Selectable phases"
        size="lg"
        items={densityItems}
        value={["compact"]}
      />,
    );

    const group = screen.getByRole("group", { name: "Selectable phases" });
    const compact = screen.getByRole("checkbox", { name: "Compact" });
    const disabled = screen.getByRole("checkbox", { name: "Disabled" });

    expect(group.getAttribute("data-dn-size")).toBe("lg");
    expect(compact.getAttribute("data-dn-size")).toBe("lg");
    expect(compact.hasAttribute("data-dn-clickable")).toBe(false);
    expect(compact.hasAttribute("data-dn-choice-card")).toBe(false);
    expect(compact.getAttribute("aria-checked")).toBe("true");
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
  });

  it("renders interactive option cards while keeping disabled selections", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <CheckboxGroup
        aria-label="Selectable phases"
        card
        items={densityItems}
        value={["disabled"]}
        onValueChange={onValueChange}
      />,
    );

    const compact = screen.getByRole("checkbox", { name: "Compact" });
    const disabled = screen.getByRole("checkbox", { name: "Disabled" });
    expect(compact.getAttribute("data-dn-border")).toBe("border");
    expect(compact.getAttribute("data-dn-shadow")).toBe("2xs");
    expect(disabled.hasAttribute("data-dn-choice-card")).toBe(true);
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
    expect(disabled.getAttribute("aria-checked")).toBe("true");

    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(compact);
    expect(onValueChange).toHaveBeenCalledWith(
      ["disabled", "compact"],
      expect.any(Object),
    );
  });

  it("applies card styling to custom Checkbox children only inside the group", async () => {
    const user = userEvent.setup();

    render(
      <>
        <CheckboxGroup aria-label="Selectable phases" card>
          <div>
            <Checkbox value="compact">Compact</Checkbox>
          </div>
        </CheckboxGroup>
        <Checkbox>Independent</Checkbox>
      </>,
    );

    const compact = screen.getByRole("checkbox", { name: "Compact" });
    const independent = screen.getByRole("checkbox", { name: "Independent" });
    expect(compact.hasAttribute("data-dn-choice-card")).toBe(true);
    expect(independent.hasAttribute("data-dn-choice-card")).toBe(false);

    await user.tab();
    expect(document.activeElement).toBe(compact);
    await user.keyboard("[Space]");
    expect(compact.getAttribute("aria-checked")).toBe("true");
  });
});
