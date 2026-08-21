import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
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

  it("consumes an inherited size scope for alert typography", () => {
    const alertStyles = readFileSync("./src/Alert/Alert.css", "utf8");
    render(
      <div data-dn-size="lg">
        <Alert>Message</Alert>
      </div>,
    );

    const alert = screen.getByRole("status");

    expect(alert.hasAttribute("data-dn-size")).toBe(false);
    expect(alertStyles).toMatch(
      /\.dn-base-ui-alert\s*\{[^}]*font-family: var\(--dn-font-family\);[^}]*font-size: var\(--dn-size-current-font\);[^}]*line-height: var\(--dn-size-current-line\);/s,
    );
  });

  it("allows an explicit alert size to override its parent size scope", () => {
    render(
      <div data-dn-size="xs">
        <Alert size="lg">Message</Alert>
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-size")).toBe("lg");
  });

  it("renders a semantic status color", () => {
    render(<Alert color="success">Saved</Alert>);

    expect(screen.getByRole("status").getAttribute("data-dn-color")).toBe(
      "success",
    );
  });
});
