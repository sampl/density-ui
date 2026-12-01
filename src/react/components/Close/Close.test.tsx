import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Close, type CloseProps } from "../../index";
import { readFileSync } from "node:fs";

describe("Close", () => {
  it("renders a full-radius square close button with a default accessible label", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Close
        appearance="outline"
        emphasis="primary"
        size="sm"
        onClick={onClick}
      />,
    );

    const close = screen.getByRole("button", { name: "Close" });
    expect(close.getAttribute("data-dn-appearance")).toBe("outline");
    expect(close.getAttribute("data-dn-size")).toBe("sm");
    expect(close.hasAttribute("data-dn-button-square")).toBe(true);
    expect(close.classList.contains("dn-base-ui-close")).toBe(true);
    expect(close.getAttribute("data-dn-radius")).toBe("full");
    expect(close.querySelector("svg")).toBeTruthy();

    await user.click(close);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["flex", { display: "flex", flexDirection: "column" }],
    ["grid", { display: "grid" }],
  ] as const)(
    "keeps a fixed square width inside stretch-default %s parents",
    (_layout, parentStyle) => {
      render(
        <div style={parentStyle}>
          <Close aria-label="Default close" />
          <Close aria-label="Small close" size="sm" />
          <Close aria-label="Large close" size="lg" />
        </div>,
      );

      ["Default close", "Small close", "Large close"].forEach((name) => {
        expect(
          screen
            .getByRole("button", { name })
            .classList.contains("dn-base-ui-close"),
        ).toBe(true);
      });
      expect(
        screen.getByRole("button", { name: "Small close" }).dataset.dnSize,
      ).toBe("sm");
      expect(
        screen.getByRole("button", { name: "Large close" }).dataset.dnSize,
      ).toBe("lg");
    },
  );

  it("uses fixed low icon padding without exposing a padding option", () => {
    expectTypeOf<
      "padding" extends keyof CloseProps ? true : false
    >().toEqualTypeOf<false>();
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/shared/iconButtonContent.css",
      "utf8",
    );
    document.head.append(style);
    try {
      const legacyProps = { padding: true, "aria-label": "Dismiss" };
      render(<Close {...legacyProps} style={{ height: 30 }} />);
      const close = screen.getByRole("button", { name: "Dismiss" });
      expect(close.getAttribute("data-dn-padding")).toBe("md");
      expect(close.style.height).toBe("30px");
      const content = close.querySelector(".dn-icon-button-content")!;
      expect(content).toBeTruthy();
      expect(getComputedStyle(content).display).toBe("grid");
      expect(getComputedStyle(content).inlineSize).toContain(
        "--dn-size-current-height",
      );
      expect(getComputedStyle(content).inlineSize).toContain(
        "--dn-size-current-font",
      );
      expect(content.querySelector("svg")?.getAttribute("width")).toBe("1em");
    } finally {
      style.remove();
    }
  });

  it("preserves a caller class alongside its local style class", () => {
    render(<Close className="custom-close" />);

    const close = screen.getByRole("button", { name: "Close" });
    expect(close.classList.contains("dn-base-ui-close")).toBe(true);
    expect(close.classList.contains("custom-close")).toBe(true);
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

  it("ignores a color supplied by an untyped caller", () => {
    expectTypeOf<
      "color" extends keyof CloseProps ? true : false
    >().toEqualTypeOf<false>();
    const legacyProps = { "aria-label": "Dismiss notification", color: "red" };
    render(<Close {...legacyProps} />);

    expect(
      screen
        .getByRole("button", { name: "Dismiss notification" })
        .hasAttribute("data-dn-color"),
    ).toBe(false);
  });
});
