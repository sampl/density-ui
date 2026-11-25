import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { RadioCards, RadioGroup } from "../../index";
import { densityItems } from "../../test/componentFixtures";

describe("RadioGroup", () => {
  it("renders RadioGroup size, radio controls, and controlled changes", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <RadioGroup
        aria-label="Default density"
        size="sm"
        items={densityItems.map(({ label, ...item }) => ({
          ...item,
          title: label,
        }))}
        value="compact"
        onValueChange={onValueChange}
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Default density" });
    const compact = screen.getByRole("radio", { name: "Compact" });
    const comfortable = screen.getByRole("radio", { name: "Comfortable" });

    expect(group.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.getAttribute("data-dn-size")).toBe("sm");
    expect(compact.hasAttribute("data-dn-clickable")).toBe(false);
    expect(compact.hasAttribute("data-dn-choice-card")).toBe(false);
    expect(compact.querySelector(".dn-base-ui-radio-control")).toBeTruthy();
    const compactIndicator = compact.querySelector(
      ".dn-base-ui-radio-indicator",
    );

    expect(compactIndicator).toBeTruthy();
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

  it("renders option cards and skips disabled options during keyboard navigation", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const [compactItem, comfortableItem, disabledItem] = densityItems.map(
      ({ label, ...item }) => ({ ...item, title: label }),
    );

    function Example() {
      const [value, setValue] = useState<unknown>("compact");

      return (
        <RadioCards
          aria-label="Default density"
          items={[compactItem, disabledItem, comfortableItem]}
          value={value}
          onValueChange={(nextValue, details) => {
            setValue(nextValue);
            onValueChange(nextValue, details);
          }}
        />
      );
    }

    render(<Example />);

    const compact = screen.getByRole("radio", { name: "Compact" });
    const comfortable = screen.getByRole("radio", { name: "Comfortable" });
    const disabled = screen.getByRole("radio", { name: "Disabled" });
    expect(compact.getAttribute("data-dn-border")).toBe("border");
    expect(compact.getAttribute("data-dn-shadow")).toBe("2xs");
    expect(disabled.hasAttribute("data-dn-choice-card")).toBe(true);
    expect(disabled.getAttribute("aria-disabled")).toBe("true");

    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();

    await user.tab();
    expect(document.activeElement).toBe(compact);
    await user.keyboard("[ArrowDown]");
    expect(document.activeElement).toBe(comfortable);
    expect(comfortable.getAttribute("aria-checked")).toBe("true");
    expect(onValueChange).toHaveBeenCalledWith(
      "comfortable",
      expect.any(Object),
    );
  });
});
