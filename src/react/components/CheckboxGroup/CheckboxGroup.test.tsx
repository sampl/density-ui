import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxCards,
  RadioCards,
  setDensityDebugMode,
} from "../../index";
import { densityItems } from "../../test/componentFixtures";

const densityChoiceItems = densityItems.map(({ label, ...item }) => ({
  ...item,
  title: label,
}));

describe("CheckboxGroup", () => {
  it("uses red labels and card outlines for all choice states in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = [
      "src/react/components/Checkbox/Checkbox.css",
      "src/react/components/RadioGroup/RadioGroup.css",
      "src/react/shared/choiceCard.css",
    ]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    document.head.append(style);

    try {
      render(
        <>
          <Checkbox
            label="Horizontal field"
            fieldOrientation="horizontal"
            title="Control label"
          />
          <CheckboxCards items={densityChoiceItems} value={["compact"]} />
          <RadioCards items={densityChoiceItems} value="compact" />
        </>,
      );

      const cards = [
        ...screen.getByRole("group").querySelectorAll("[data-dn-choice-card]"),
        ...screen
          .getByRole("radiogroup")
          .querySelectorAll("[data-dn-choice-card]"),
      ];
      expect(cards).toHaveLength(6);
      const labels = [
        screen.getByText("Control label"),
        ...screen.getAllByText("Compact"),
        ...screen.getAllByText("Comfortable"),
        ...screen.getAllByText("Disabled"),
      ];
      const debugColor = "var(--dn-color-debug)";
      const colors = () => [
        ...labels.map((label) => getComputedStyle(label).color),
        ...cards.map((card) => getComputedStyle(card).outlineColor),
      ];
      const normalColors = colors();
      expect(normalColors).not.toContain(debugColor);

      setDensityDebugMode(true);
      expect(colors()).toEqual(normalColors.map(() => debugColor));

      setDensityDebugMode(false);
      expect(colors()).toEqual(normalColors);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("renders CheckboxGroup size and checkbox options", () => {
    render(
      <CheckboxGroup
        aria-label="Selectable phases"
        size="lg"
        items={densityChoiceItems}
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
      <CheckboxCards
        aria-label="Selectable phases"
        items={densityChoiceItems}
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

  it("supports custom Checkbox children without card styling", async () => {
    const user = userEvent.setup();

    render(
      <>
        <CheckboxGroup aria-label="Selectable phases">
          <div>
            <Checkbox value="compact" title="Compact" />
          </div>
        </CheckboxGroup>
        <Checkbox title="Independent" />
      </>,
    );

    const compact = screen.getByRole("checkbox", { name: "Compact" });
    const independent = screen.getByRole("checkbox", { name: "Independent" });
    expect(compact.hasAttribute("data-dn-choice-card")).toBe(false);
    expect(independent.hasAttribute("data-dn-choice-card")).toBe(false);

    await user.tab();
    expect(document.activeElement).toBe(compact);
    await user.keyboard("[Space]");
    expect(compact.getAttribute("aria-checked")).toBe("true");
  });
});
