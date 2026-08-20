import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Window } from "./index";

describe("Window", () => {
  it("uses overlay presentation and medium padding by default", () => {
    render(<Window aria-label="App preview" role="img" />);

    const window = screen.getByRole("img", { name: "App preview" });
    expect(window.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(window.getAttribute("data-dn-padding")).toBe("md");
  });

  it("applies explicit padding", () => {
    render(
      <Window aria-label="Flush app preview" role="img" padding="none" />,
    );

    expect(
      screen
        .getByRole("img", { name: "Flush app preview" })
        .getAttribute("data-dn-padding"),
    ).toBe("none");
  });

  it("renders children inside the window shell", () => {
    render(<Window>Loading preview</Window>);

    expect(screen.getByText("Loading preview")).toBeInstanceOf(HTMLElement);
  });
});
