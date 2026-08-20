import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Alert } from "../index";

describe("Alert", () => {
  it("renders its row slots and reports controlled dismissal", () => {
    const onOpenChange = vi.fn();
    render(
      <Alert
        childrenEnd="End"
        childrenStart="Start"
        dismissable
        onOpenChange={onOpenChange}
      >
        Message
      </Alert>,
    );

    expect(screen.getByRole("status").textContent).toContain("StartMessageEnd");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not render when closed", () => {
    render(<Alert open={false}>Message</Alert>);
    expect(screen.queryByRole("status")).toBeNull();
  });
});
