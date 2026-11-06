import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ErrorState } from "./ErrorState";

describe("ErrorState", () => {
  it("announces the error and runs a destructive caller action", () => {
    const onClick = vi.fn();
    render(
      <ErrorState
        description="Employee data is unavailable."
        action={{ label: "Try again", onClick }}
      />,
    );
    expect(screen.getByRole("alert").textContent).toContain(
      "Something went wrong",
    );
    expect(screen.getByText("Employee data is unavailable.")).toBeTruthy();
    const action = screen.getByRole("button", { name: "Try again" });
    expect(action.getAttribute("data-dn-color")).toBe("destructive");
    expect(action.getAttribute("data-dn-emphasis")).toBe("ghost-tertiary");
    fireEvent.click(action);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps a disabled action disabled", () => {
    const onClick = vi.fn();
    render(
      <ErrorState action={{ label: "Try again", onClick, disabled: true }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onClick).not.toHaveBeenCalled();
  });
  it("renders an optional icon above its Text title and prefers subtitle over the description alias", () => {
    render(
      <ErrorState
        title="State title"
        subtitle="State subtitle"
        description="Legacy description"
        icon={<span data-testid="state-icon">Icon</span>}
      />,
    );
    const title = screen.getByText("State title");
    const icon = screen.getByTestId("state-icon");
    expect(title.classList.contains("dn-base-ui-text")).toBe(true);
    expect(title.hasAttribute("data-dn-text-title")).toBe(true);
    expect(
      icon.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByText("State subtitle")).toBeTruthy();
    expect(screen.queryByText("Legacy description")).toBeNull();
  });
});
