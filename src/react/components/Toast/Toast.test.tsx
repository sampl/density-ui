import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Toast } from "../../index";

describe("Toast", () => {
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
    render(<Toast color="destructive" depth="4" size="lg" title="Title" />);
    expect(screen.getByRole("status").getAttribute("data-dn-color")).toBe(
      "destructive",
    );
    expect(screen.getByRole("status").getAttribute("data-dn-depth")).toBe("4");
    expect(screen.getByRole("status").getAttribute("data-dn-size")).toBe("lg");
    expect(
      screen.getByRole("status").getAttribute("data-dn-padding"),
    ).toBeNull();
  });

  it("uses depth 4 by default", () => {
    render(<Toast title="Title" />);

    expect(screen.getByRole("status").getAttribute("data-dn-depth")).toBe("4");
  });

  it("disables toast motion for reduced-motion users", () => {
    const stylesheet = readFileSync(
      resolve(process.cwd(), "src/react/components/Toast/Toast.css"),
      "utf8",
    );
    expect(stylesheet).toContain("prefers-reduced-motion: reduce");
  });
});
