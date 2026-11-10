import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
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
        radius="sm"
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
    render(
      <Switch checked appearance="outline" emphasis="primary" size="xl" />,
    );

    const switchControl = screen.getByRole("switch");
    expect(switchControl.getAttribute("data-dn-appearance")).toBe("outline");
    expect(switchControl.getAttribute("data-dn-size")).toBe("xl");
  });
});

describe("Switch radius", () => {
  it("defaults to full rounding", () => {
    const { container } = render(<Switch aria-label="Radius" />);
    for (const part of container.querySelectorAll("[data-dn-radius]")) {
      expect(part.getAttribute("data-dn-radius")).toBe("full");
    }
    expect(container.querySelectorAll("[data-dn-radius]")).toHaveLength(2);
  });

  it.each([
    "none",
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "full",
  ] as const)("applies %s rounding to both parts", (radius) => {
    const { container } = render(
      <Switch radius={radius} aria-label="Radius" />,
    );
    const track = container.querySelector<HTMLElement>(
      ".dn-base-ui-switch-track",
    );
    expect(track?.style.getPropertyValue("--dn-switch-radius")).toBe(
      radius === "none" ? "0px" : `var(--dn-radius-${radius})`,
    );
    for (const part of container.querySelectorAll("[data-dn-radius]")) {
      expect(part.getAttribute("data-dn-radius")).toBe(radius);
    }
  });
});

it("scales Switch rounding with the smaller anatomy", () => {
  const styles = readFileSync(
    "./src/react/components/Switch/Switch.css",
    "utf8",
  );
  expect(styles).toContain(
    "border-radius: calc(var(--dn-switch-radius) * 0.6933333333)",
  );
});
