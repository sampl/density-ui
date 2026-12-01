import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Toast } from "../../index";

describe("Toast", () => {
  it.each(["none", "sm", "md", "lg"] as const)(
    "sets a local %s padding scope",
    (padding) => {
      render(<Toast title="Padding feedback" padding={padding} />);
      expect(screen.getByRole("status").getAttribute("data-dn-padding")).toBe(
        padding,
      );
    },
  );
  it("uses step-down color for standalone slot icons", () => {
    const styles = readFileSync(
      "./src/react/components/Toast/Toast.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-toast__start > svg,\s*\.dn-base-ui-toast__end > svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each([undefined, "success", "warning", "destructive"] as const)(
    "keeps %s subtitle foreground in the toast context",
    (color) => {
      render(<Toast title="Saved" subtitle="Ready to use" color={color} />);
      expect(
        screen.getByText("Ready to use").hasAttribute("data-dn-emphasis"),
      ).toBe(false);
      const styles = readFileSync(
        "./src/react/components/Toast/Toast.css",
        "utf8",
      );
      expect(styles).toMatch(
        /\.dn-base-ui-toast\s*\{[^}]*--dn-color-text-current: var\(--dn-color-text\);[^}]*--dn-color-text-step-down: var\(--dn-color-text-secondary\);/s,
      );
      expect(styles).toMatch(
        /\.dn-base-ui-toast\[data-dn-color\]\s*\{[^}]*--dn-color-text-current: var\(--dn-color-current-foreground\);[^}]*--dn-color-text-step-down: var\(--dn-color-current-foreground\);/s,
      );
    },
  );

  it("uses contextual lower-contrast supporting text without a nested emphasis scope", () => {
    const styles = readFileSync(
      "./src/react/components/Toast/Toast.css",
      "utf8",
    );
    expect(styles).not.toMatch(
      /\.dn-base-ui-toast__title,\s*\.dn-base-ui-toast__subtitle\s*\{[^}]*color:/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-toast__subtitle\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each([false, true])(
    "keeps message content and trailing actions usable with a leading icon: %s",
    (leading) => {
      const onUndo = vi.fn();
      render(
        <Toast
          childrenStart={
            leading ? <span aria-hidden="true">✓</span> : undefined
          }
          childrenEnd={<button onClick={onUndo}>Undo</button>}
          title="File saved"
          subtitle="Your changes are available"
        />,
      );

      expect(screen.getByRole("status").textContent).toContain(
        "File savedYour changes are available",
      );
      fireEvent.click(screen.getByRole("button", { name: "Undo" }));
      expect(onUndo).toHaveBeenCalledOnce();
    },
  );

  it("renders content and reports controlled dismissal", () => {
    const onOpenChange = vi.fn();
    render(
      <Toast
        childrenEnd="End"
        childrenStart="Start"
        dismissable
        onOpenChange={onOpenChange}
        subtitle="Subtitle"
        title="Title"
      />,
    );

    expect(screen.getByRole("status").textContent).toContain(
      "StartTitleSubtitleEnd",
    );
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("anchors its dismiss control at the toast's upper right", () => {
    const stylesheet = readFileSync(
      resolve(process.cwd(), "src/react/components/Toast/Toast.css"),
      "utf8",
    );
    render(<Toast dismissable title="Title" />);

    expect(
      screen
        .getByRole("button", { name: "Close" })
        .classList.contains("dn-base-ui-toast__dismiss"),
    ).toBe(true);
    expect(stylesheet).toMatch(
      /\.dn-base-ui-toast__dismiss\s*\{[^}]*position: absolute;[^}]*top: var\(--dn-size-current-gap\);[^}]*right: var\(--dn-size-current-gap\);[^}]*z-index: 1;/s,
    );
  });

  it("uses the requested size and depth", () => {
    render(<Toast color="destructive" depth={2} size="lg" title="Title" />);
    expect(screen.getByRole("status").getAttribute("data-dn-color")).toBe(
      "destructive",
    );
    expect(screen.getByRole("status").getAttribute("data-dn-depth")).toBe("2");
    expect(screen.getByRole("status").getAttribute("data-dn-size")).toBe("lg");
    expect(screen.getByRole("status").getAttribute("data-dn-padding")).toBe(
      "md",
    );
  });

  it("uses raised depth 1 by default", () => {
    render(<Toast title="Title" />);

    expect(screen.getByRole("status").getAttribute("data-dn-depth")).toBe("1");
  });

  it("disables toast motion for reduced-motion users", () => {
    const stylesheet = readFileSync(
      resolve(process.cwd(), "src/react/components/Toast/Toast.css"),
      "utf8",
    );
    expect(stylesheet).toContain("prefers-reduced-motion: reduce");
  });
});
