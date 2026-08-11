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
    render(
      <LoadingSpinner
        label="Syncing"
        showLabel
        emphasis="secondary"
        size="sm"
        orientation="vertical"
      />,
    );

    const spinner = screen.getByRole("status");
    expect(spinner.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(spinner.getAttribute("data-dn-size")).toBe("sm");
    expect(spinner.getAttribute("data-dn-orientation")).toBe("vertical");
    expect(screen.getByText("Syncing")).toBeTruthy();
  });

  it("keeps labels visually hidden by default", () => {
    render(<LoadingSpinner label="Loading" />);

    expect(
      screen
        .getByText("Loading")
        .classList.contains("dn-base-ui-loading-spinner-label-hidden"),
    ).toBe(true);
  });
});
