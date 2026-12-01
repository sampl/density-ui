import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { Alert, setDensityDebugMode } from "../../index";

describe("Alert", () => {
  it.each(["none", "sm", "md", "lg"] as const)(
    "sets a local %s padding scope",
    (padding) => {
      render(<Alert title="Padding feedback" padding={padding} />);
      expect(screen.getByRole("status").getAttribute("data-dn-padding")).toBe(
        padding,
      );
    },
  );
  it("reserves dismiss control space for content and trailing actions only while dismissable", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Alert/Alert.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { rerender } = render(
        <Alert childrenEnd={<button>Retry</button>} title={<>Message</>} />,
      );
      const alert = screen.getByRole("status");
      const normalPadding = getComputedStyle(alert).paddingRight;

      rerender(
        <Alert
          dismissable
          childrenEnd={<button>Retry</button>}
          title={<>Message</>}
        />,
      );
      expect(getComputedStyle(alert).paddingRight.replace(/\s/g, "")).toBe(
        "calc(var(--dn-size-current-height)+var(--dn-size-current-gap))",
      );
      rerender(
        <Alert
          dismissable
          padding="none"
          childrenEnd={<button>Retry</button>}
          title="Message"
        />,
      );
      expect(alert.getAttribute("data-dn-padding")).toBe("none");
      expect(getComputedStyle(alert).paddingRight.replace(/\s/g, "")).toBe(
        "calc(var(--dn-size-current-height)+var(--dn-size-current-gap))",
      );
      expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
      expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();

      rerender(<Alert title={<>Message</>} />);
      expect(getComputedStyle(alert).paddingRight).toBe(normalPadding);
    } finally {
      style.remove();
    }
  });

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
          <Alert title={<>Neutral message</>} />
          <Alert color="warning" title={<>Status message</>} />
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
          title={<>Connection interrupted</>}
        />,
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
        title={<>Message</>}
      />,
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
    render(<Alert dismissable title={<>Message</>} />);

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
    render(<Alert open={false} title={<>Message</>} />);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("consumes an inherited size scope for alert typography", () => {
    const alertStyles = readFileSync(
      "./src/react/components/Alert/Alert.css",
      "utf8",
    );
    render(
      <div data-dn-size="lg">
        <Alert title={<>Message</>} />
      </div>,
    );

    const alert = screen.getByRole("status");

    expect(alert.hasAttribute("data-dn-size")).toBe(false);
    expect(alert.getAttribute("data-dn-padding")).toBe("md");
    expect(alertStyles).toMatch(
      /\.dn-base-ui-alert\s*\{[^}]*font-family: var\(--dn-font-family\);[^}]*font-size: var\(--dn-size-current-font\);[^}]*line-height: var\(--dn-size-current-line\);/s,
    );
  });

  it("keeps normal local padding inside a flush ancestor", () => {
    render(
      <div data-dn-padding="none">
        <Alert title={<>Message</>} />
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-padding")).toBe(
      "md",
    );
  });

  it("allows an explicit alert size to override its parent size scope", () => {
    render(
      <div data-dn-size="xs">
        <Alert size="lg" title={<>Message</>} />
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-size")).toBe("lg");
  });

  it("renders a semantic status color and emphasis", () => {
    render(<Alert color="success" emphasis="primary" title={<>Saved</>} />);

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
        <Alert title={<>Message</>} />
      </div>,
    );

    expect(screen.getByRole("status").hasAttribute("data-dn-emphasis")).toBe(
      false,
    );

    rerender(
      <div data-dn-emphasis="primary">
        <Alert emphasis="secondary" title={<>Message</>} />
      </div>,
    );

    expect(screen.getByRole("status").getAttribute("data-dn-emphasis")).toBe(
      "secondary",
    );
  });
});
