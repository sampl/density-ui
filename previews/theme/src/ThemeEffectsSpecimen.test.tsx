import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeEffectsSpecimen } from "./ThemeEffectsSpecimen";

describe("Theme effects inventory", () => {
  it("shows the selected theme's resolved gradient and shadow values", () => {
    const image = "--dn-background-image-depth--2";
    const shadow = "--dn-shadow-depth--2-edge";
    const { rerender } = render(
      <ThemeEffectsSpecimen
        values={{
          [image]: "linear-gradient(black, transparent)",
          [shadow]: "inset 0 2px 4px black",
        }}
      />,
    );
    fireEvent.click(screen.getByText("Surface effect variables"));
    expect(screen.getByText(image)).toBeTruthy();
    expect(
      screen.getByText("linear-gradient(black, transparent)"),
    ).toBeTruthy();
    expect(screen.getByText("inset 0 2px 4px black")).toBeTruthy();
    rerender(
      <ThemeEffectsSpecimen
        values={{ [image]: "none", [shadow]: "0 0 0 0 transparent" }}
      />,
    );
    expect(
      screen.queryByText("linear-gradient(black, transparent)"),
    ).toBeNull();
    expect(screen.getByText("none")).toBeTruthy();
    expect(screen.getByText("0 0 0 0 transparent")).toBeTruthy();
  });
});
