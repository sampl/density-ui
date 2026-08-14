import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stat } from "./index";

describe("Stat", () => {
  it("applies density size to label, value, and unit", () => {
    render(<Stat label="Revenue" unit="USD" value="$42k" size="xl" />);

    expect(screen.getByText("Revenue").hasAttribute("data-dn-size")).toBe(
      false,
    );
    expect(screen.getByText("$42k").hasAttribute("data-dn-size")).toBe(false);
    expect(screen.getByText("USD").hasAttribute("data-dn-size")).toBe(false);
  });

  it("stacks vertical labels while keeping value and unit grouped", () => {
    render(
      <Stat label="Latency" orientation="vertical" unit="ms" value="15" />,
    );

    const stat = screen
      .getByText("Latency")
      .closest<HTMLElement>("[data-dn-orientation]");
    const value = screen.getByText("15");
    const unit = screen.getByText("ms");
    const valueGroup = value.closest<HTMLElement>("[data-dn-stat-value-group]");

    expect(stat?.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(stat?.style.flexDirection).toBe("column");
    expect(valueGroup).toBeTruthy();
    expect(valueGroup).toBe(unit.closest("[data-dn-stat-value-group]"));
    expect(valueGroup?.style.alignItems).toBe("baseline");
    expect(valueGroup?.style.whiteSpace).toBe("nowrap");
  });

  it("keeps vertical labels small when the stat value is large", () => {
    render(
      <Stat label="Revenue" orientation="vertical" size="3xl" value="$42k" />,
    );

    expect(screen.getByText("Revenue").getAttribute("data-dn-size")).toBe(
      "sm",
    );
    expect(screen.getByText("$42k").hasAttribute("data-dn-size")).toBe(
      false,
    );
  });

  it("keeps the value in the same emphasis color scope as its labels", () => {
    render(
      <Stat emphasis="secondary" label="Revenue" unit="USD" value="$42k" />,
    );

    const value = screen.getByText("$42k");
    expect(value.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(value.style.color).toBe("");
  });
});
