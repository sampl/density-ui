import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Window } from "../../index";
import { readFileSync } from "node:fs";

describe("Window", () => {
  it("uses a depth surface and local padding by default", () => {
    render(<Window aria-label="App preview" role="img" />);

    const window = screen.getByRole("img", { name: "App preview" });
    expect(window.getAttribute("data-dn-depth")).toBe("1");
    expect(window.getAttribute("data-dn-padding")).toBeNull();
  });

  it("applies explicit padding", () => {
    render(
      <Window aria-label="Flush app preview" role="img" padding={false} />,
    );

    expect(
      screen
        .getByRole("img", { name: "Flush app preview" })
        .getAttribute("data-dn-padding"),
    ).toBe("false");
  });

  it("renders children inside the window shell", () => {
    render(<Window>Loading preview</Window>);

    expect(screen.getByText("Loading preview")).toBeInstanceOf(HTMLElement);
  });

  it("reports dismissal only when dismissable", () => {
    const onDismiss = vi.fn();
    render(
      <Window dismissable onDismiss={onDismiss}>
        Preview
      </Window>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("positions its dismiss control in the upper-right corner", () => {
    const windowStyles = readFileSync(
      "./src/react/components/Window/Window.css",
      "utf8",
    );

    expect(windowStyles).toMatch(
      /\.dn-base-ui-window-dismiss\s*\{[^}]*position:\s*absolute;[^}]*top:\s*var\(--dn-size-current-gap\);[^}]*right:\s*var\(--dn-size-current-gap\);/s,
    );
  });
});
