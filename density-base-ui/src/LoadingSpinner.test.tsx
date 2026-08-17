import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoadingSpinner } from "./index";

describe("LoadingSpinner", () => {
  it("is hidden from assistive technology when unlabeled", () => {
    const { container } = render(<LoadingSpinner />);

    const spinner = container.querySelector(".dn-base-ui-loading-spinner");
    expect(spinner?.getAttribute("aria-hidden")).toBe("true");
    expect(spinner?.hasAttribute("role")).toBe(false);
  });

  it("uses status semantics and Density attrs when labeled", () => {
    render(<LoadingSpinner label="Syncing" size="sm" orientation="vertical" />);

    const spinner = screen.getByRole("status");
    expect(spinner.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(spinner.getAttribute("data-dn-size")).toBe("sm");
    expect(spinner.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(screen.getByText("Syncing")).toBeTruthy();
  });

  it("renders supplied labels visibly", () => {
    render(<LoadingSpinner label="Loading" />);

    expect(screen.getByText("Loading").className).toBe(
      "dn-base-ui-loading-spinner-label",
    );
  });
});
