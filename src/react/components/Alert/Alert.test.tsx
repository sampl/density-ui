import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { Alert, setDensityDebugMode } from "../../index";

describe("Alert", () => {
  it("colors neutral and status alert content and outlines in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Alert/Alert.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <>
          <Alert>Neutral message</Alert>
          <Alert color="warning">Status message</Alert>
        </>,
      );

      const alerts = screen.getAllByRole("status");
      const messages = [
        screen.getByText("Neutral message"),
        screen.getByText("Status message"),
      ];
      const color = "var(--dn-color-debug)";
      const appearances = () =>
        alerts.map((alert) => [
          getComputedStyle(alert).color,
          getComputedStyle(alert).outline,
        ]);
      const normal = appearances();

      setDensityDebugMode(true);
      expect(appearances()).toEqual(
        normal.map(() => [color, `1px solid ${color}`]),
      );
      expect(
        messages.map((message) => getComputedStyle(message).color),
      ).toEqual([color, color]);

      setDensityDebugMode(false);
      expect(appearances()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("steps down standalone icons in both slots for neutral alerts", () => {
    const styles = readFileSync(
      "./src/react/components/Alert/Alert.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-alert:not\(\[data-dn-color\]\)\s*> :is\(\s*\.dn-base-ui-alert__start,\s*\.dn-base-ui-alert__end\s*\)\s*> svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each([false, true])(
    "keeps status content and trailing actions usable with a leading icon: %s",
    (leading) => {
      const onRetry = vi.fn();
      render(
        <Alert
          childrenStart={
            leading ? <span aria-hidden="true">!</span> : undefined
          }
          childrenEnd={<button onClick={onRetry}>Retry</button>}
        >
          Connection interrupted
        </Alert>,
      );

      expect(screen.getByRole("status").textContent).toContain(
        "Connection interrupted",
      );
      fireEvent.click(screen.getByRole("button", { name: "Retry" }));
      expect(onRetry).toHaveBeenCalledOnce();
    },
  );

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

  it("anchors its dismiss control at the alert's upper right", () => {
    const alertStyles = readFileSync(
      "./src/react/components/Alert/Alert.css",
      "utf8",
    );
    render(<Alert dismissable>Message</Alert>);

    expect(
      screen
        .getByRole("button", { name: "Close" })
        .classList.contains("dn-base-ui-alert__dismiss"),
    ).toBe(true);
    expect(alertStyles).toMatch(
      /\.dn-base-ui-alert__dismiss\s*\{[^}]*position: absolute;[^}]*top: var\(--dn-size-current-gap\);[^}]*right: var\(--dn-size-current-gap\);[^}]*z-index: 1;/s,
    );
  });

  it("does not render when closed", () => {
    render(<Alert open={false}>Message</Alert>);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("consumes an inherited size scope for alert typography", () => {
    const alertStyles = readFileSync(
      "./src/react/components/Alert/Alert.css",
      "utf8",
    );
    render(
      <div data-dn-size="lg">
        <Alert>Message</Alert>
      </div>,
    );

    const alert = screen.getByRole("status");

    expect(alert.hasAttribute("data-dn-size")).toBe(false);
    expect(alert.getAttribute("data-dn-padding")).toBeNull();
    expect(alertStyles).toMatch(
      /\.dn-base-ui-alert\s*\{[^}]*font-family: var\(--dn-font-family\);[^}]*font-size: var\(--dn-size-current-font\);[^}]*line-height: var\(--dn-size-current-line\);/s,
    );
  });

  it("keeps its built-in padding when an ancestor removes padding", () => {
    render(
      <div data-dn-padding="false">
        <Alert>Message</Alert>
      </div>,
    );

    expect(
      screen.getByRole("status").getAttribute("data-dn-padding"),
    ).toBeNull();
  });

  it("allows an explicit alert size to override its parent size scope", () => {
    render(
      <div data-dn-size="xs">
        <Alert size="lg">Message</Alert>
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-size")).toBe("lg");
  });

  it("renders a semantic status color and emphasis", () => {
    render(
      <Alert color="success" emphasis="primary">
        Saved
      </Alert>,
    );

    const alert = screen.getByRole("status");
    expect(alert.getAttribute("data-dn-color")).toBe("success");
    expect(alert.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(alert.hasAttribute("data-dn-appearance")).toBe(false);
  });

  it("uses shared semantic surface aliases for colored emphasis treatments", () => {
    const alertStyles = readFileSync(
      "./src/react/components/Alert/Alert.css",
      "utf8",
    );

    expect(alertStyles).toMatch(
      /\.dn-base-ui-alert\[data-dn-color\]\s*\{[^}]*background: var\(--dn-color-current-surface-background\);[^}]*color: var\(--dn-color-current-surface-foreground\);[^}]*outline: 1px solid var\(--dn-color-current-surface-border\);/s,
    );
  });

  it("inherits emphasis unless an alert sets it explicitly", () => {
    const { rerender } = render(
      <div data-dn-emphasis="primary">
        <Alert>Message</Alert>
      </div>,
    );

    expect(screen.getByRole("status").hasAttribute("data-dn-emphasis")).toBe(
      false,
    );

    rerender(
      <div data-dn-emphasis="primary">
        <Alert emphasis="secondary">Message</Alert>
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-emphasis")).toBe(
      "secondary",
    );
  });
});
