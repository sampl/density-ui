import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { MacTrafficLights } from "../../index";

describe("MacTrafficLights", () => {
  it.each([
    ["color", "16px"],
    ["color", "24px"],
    ["gray", "16px"],
    ["gray", "24px"],
  ] as const)(
    "keeps native dimensions for %s controls at a %s root font size",
    (variant, fontSize) => {
      const componentStyle = document.createElement("style");
      componentStyle.textContent = readFileSync(
        "./src/react/components/MacTrafficLights/MacTrafficLights.css",
        "utf8",
      );
      document.head.append(componentStyle);
      const originalFontSize = document.documentElement.style.fontSize;
      document.documentElement.style.fontSize = fontSize;

      try {
        render(
          <>
            {[
              ["2xs", "1.25rem", "0.25rem"],
              ["xs", "1.375rem", "0.25rem"],
              ["sm", "1.5rem", "0.3125rem"],
              ["md", "1.75rem", "0.375rem"],
              ["lg", "2rem", "0.4375rem"],
              ["xl", "2.25rem", "0.5rem"],
              ["2xl", "2.5rem", "0.5625rem"],
              ["3xl", "2.75rem", "0.625rem"],
            ].map(([size, height, gap]) => (
              <div
                key={size}
                data-dn-size={size}
                style={{
                  // Set the inherited scope values without depending on core CSS.
                  ["--dn-size-current-height" as string]: height,
                  ["--dn-size-current-gap" as string]: gap,
                }}
              >
                <MacTrafficLights variant={variant} />
              </div>
            ))}
          </>,
        );

        for (const group of screen.getAllByRole("group")) {
          expect(getComputedStyle(group).gap).toBe("9px");
        }
        for (const button of screen.getAllByRole("button")) {
          const styles = getComputedStyle(button);
          expect(styles.width).toBe("14px");
          expect(styles.height).toBe("14px");
          expect(styles.minWidth).toBe("14px");
          expect(styles.minHeight).toBe("14px");
          expect(styles.boxSizing).toBe("border-box");
          expect(styles.flexShrink).toBe("0");
        }
      } finally {
        document.documentElement.style.fontSize = originalFontSize;
        componentStyle.remove();
      }
    },
  );

  it("renders gray traffic lights while preserving button semantics", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<MacTrafficLights onClose={onClose} variant="gray" />);

    const group = screen.getByRole("group", { name: "Window controls" });
    const close = screen.getByRole("button", { name: "Close" });
    const minimize = screen.getByRole("button", { name: "Minimize" });
    const zoom = screen.getByRole("button", { name: "Zoom" });

    expect(group.className).toContain("dn-base-ui-mac-traffic-lights");
    expect(close.className).toContain("dn-base-ui-mac-traffic-light");
    expect(group.getAttribute("data-dn-mac-traffic-lights-variant")).toBe(
      "gray",
    );
    expect(close.getAttribute("data-dn-mac-traffic-light")).toBe("close");
    expect(close.getAttribute("data-dn-mac-traffic-light-variant")).toBe(
      "gray",
    );
    expect(minimize.getAttribute("data-dn-mac-traffic-light-variant")).toBe(
      "gray",
    );
    expect(zoom.getAttribute("data-dn-mac-traffic-light-variant")).toBe("gray");

    await user.click(close);

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
