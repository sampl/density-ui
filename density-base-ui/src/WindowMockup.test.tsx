import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WindowMockup } from "./index";

describe("WindowMockup", () => {
  it("uses overlay presentation and medium padding by default", () => {
    render(<WindowMockup aria-label="App preview" role="img" />);

    const windowMockup = screen.getByRole("img", { name: "App preview" });
    expect(windowMockup.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(windowMockup.getAttribute("data-dn-padding")).toBe("md");
  });

  it("applies explicit padding", () => {
    render(
      <WindowMockup aria-label="Flush app preview" role="img" padding="none" />,
    );

    expect(
      screen
        .getByRole("img", { name: "Flush app preview" })
        .getAttribute("data-dn-padding"),
    ).toBe("none");
  });

  it("renders children inside the window shell", () => {
    render(<WindowMockup>Loading preview</WindowMockup>);

    expect(screen.getByText("Loading preview")).toBeInstanceOf(HTMLElement);
  });
});
