import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders a reusable empty presentation and secondary caller action", () => {
    const onClick = vi.fn();
    render(
      <EmptyState
        title="No employees"
        description="Invite your team to get started."
        action={{ label: "Invite employees", onClick }}
      />,
    );
    expect(screen.getByText("No employees")).toBeTruthy();
    expect(screen.getByText("Invite your team to get started.")).toBeTruthy();
    const action = screen.getByRole("button", { name: "Invite employees" });
    expect(action.getAttribute("data-dn-emphasis")).toBe("secondary");
    fireEvent.click(action);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("has useful defaults without adding an action", () => {
    render(<EmptyState />);
    expect(screen.getByText("No items")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("renders an optional icon above its Text title and prefers subtitle over the description alias", () => {
    render(
      <EmptyState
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
  it("defaults both text lines to ghost-tertiary without changing the action", () => {
    render(
      <EmptyState
        title="No employees"
        subtitle="Try another search."
        action={{ label: "Clear search", onClick: () => {} }}
      />,
    );
    expect(
      screen.getByText("No employees").getAttribute("data-dn-emphasis"),
    ).toBe("ghost-tertiary");
    expect(
      screen.getByText("Try another search.").getAttribute("data-dn-emphasis"),
    ).toBe("ghost-tertiary");
    expect(
      screen
        .getByRole("button", { name: "Clear search" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it.each([
    "primary",
    "secondary",
    "ghost-secondary",
    "ghost-tertiary",
  ] as const)(
    "overrides both text lines with %s while retaining title typography and the independent action",
    (emphasis) => {
      render(
        <EmptyState
          title="No employees"
          subtitle="Try another search."
          emphasis={emphasis}
          icon={<span data-testid="empty-icon">Icon</span>}
          action={{ label: "Clear search", onClick: () => {} }}
        />,
      );
      const title = screen.getByText("No employees");
      expect(title.getAttribute("data-dn-emphasis")).toBe(emphasis);
      expect(title.hasAttribute("data-dn-text-title")).toBe(true);
      expect(
        screen
          .getByText("Try another search.")
          .getAttribute("data-dn-emphasis"),
      ).toBe(emphasis);
      expect(
        screen
          .getByTestId("empty-icon")
          .parentElement?.hasAttribute("data-dn-emphasis"),
      ).toBe(false);
      expect(
        screen
          .getByRole("button", { name: "Clear search" })
          .getAttribute("data-dn-emphasis"),
      ).toBe("secondary");
    },
  );
});
