import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Toggle, ToggleGroup } from "../index";

describe("Toggle", () => {
  it("renders size as a Density presentation attribute", () => {
    render(
      <Toggle pressed={false} size="sm" onPressedChange={() => {}}>
        Day
      </Toggle>,
    );

    const toggle = screen.getByRole("button", { name: "Day" });

    expect(toggle.getAttribute("data-dn-presentation")).toBe("button");
    expect(toggle.getAttribute("data-dn-size")).toBe("sm");
  });
});

describe("ToggleGroup", () => {
  it("renders size as a Density presentation scope", () => {
    render(
      <ToggleGroup size="xs">
        <Toggle pressed={true} onPressedChange={() => {}}>
          Day
        </Toggle>
        <Toggle pressed={false} onPressedChange={() => {}}>
          Week
        </Toggle>
      </ToggleGroup>,
    );

    const group = screen.getByRole("group");
    const dayToggle = screen.getByRole("button", { name: "Day" });
    const weekToggle = screen.getByRole("button", { name: "Week" });

    expect(group.getAttribute("data-dn-presentation")).toBe("button-group");
    expect(group.getAttribute("data-dn-size")).toBe("xs");
    expect(dayToggle.hasAttribute("data-dn-size")).toBe(false);
    expect(weekToggle.hasAttribute("data-dn-size")).toBe(false);
  });

  it("allows a child toggle size to override the group scope", () => {
    render(
      <ToggleGroup size="xs">
        <Toggle pressed={true} onPressedChange={() => {}}>
          Day
        </Toggle>
        <Toggle pressed={false} size="lg" onPressedChange={() => {}}>
          Week
        </Toggle>
      </ToggleGroup>,
    );

    const group = screen.getByRole("group");
    const dayToggle = screen.getByRole("button", { name: "Day" });
    const weekToggle = screen.getByRole("button", { name: "Week" });

    expect(group.getAttribute("data-dn-size")).toBe("xs");
    expect(dayToggle.hasAttribute("data-dn-size")).toBe(false);
    expect(weekToggle.getAttribute("data-dn-size")).toBe("lg");
  });
});
