import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Close } from "../index";

describe("Close", () => {
  it("renders a full-radius square close button with a default accessible label", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(<Close emphasis="outline" size="sm" onClick={onClick} />);

    const close = screen.getByRole("button", { name: "Close" });
    expect(close.getAttribute("data-dn-emphasis")).toBe("outline");
    expect(close.getAttribute("data-dn-size")).toBe("sm");
    expect(close.style.aspectRatio).toBe("1 / 1");
    expect(close.getAttribute("data-dn-radius")).toBe("full");
    expect(close.querySelector("svg")).toBeTruthy();

    await user.click(close);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("allows a custom radius", () => {
    render(<Close radius="none" />);

    expect(
      screen
        .getByRole("button", { name: "Close" })
        .getAttribute("data-dn-radius"),
    ).toBe("none");
  });

  it("allows the accessible label to be overridden", () => {
    render(<Close aria-label="Dismiss notification" />);

    expect(
      screen.getByRole("button", { name: "Dismiss notification" }),
    ).toBeTruthy();
  });
});
