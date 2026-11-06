import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Spinner } from "../../index";

describe("Spinner", () => {
  it("exposes an explicit emphasis without changing the default", () => {
    const { container, rerender } = render(<Spinner />);
    expect(container.firstElementChild?.hasAttribute("data-dn-emphasis")).toBe(
      false,
    );
    rerender(<Spinner emphasis="ghost-tertiary" />);
    expect(container.firstElementChild?.getAttribute("data-dn-emphasis")).toBe(
      "ghost-tertiary",
    );
  });
  it("is hidden from assistive technology when unlabeled", () => {
    const { container } = render(<Spinner />);

    const spinner = container.querySelector(".dn-base-ui-spinner");
    expect(spinner?.getAttribute("aria-hidden")).toBe("true");
    expect(spinner?.hasAttribute("role")).toBe(false);
  });

  it("uses status semantics and Density attrs when labeled", () => {
    render(<Spinner label="Syncing" size="sm" orientation="vertical" />);

    const spinner = screen.getByRole("status");
    expect(spinner.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(spinner.getAttribute("data-dn-size")).toBe("sm");
    expect(spinner.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(screen.getByText("Syncing")).toBeTruthy();
  });

  it("renders supplied labels visibly", () => {
    render(<Spinner label="Loading" />);

    expect(screen.getByText("Loading").className).toBe(
      "dn-base-ui-spinner-label",
    );
  });
});
