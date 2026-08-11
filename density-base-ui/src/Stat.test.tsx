import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stat } from "./index";

describe("Stat", () => {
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
});
