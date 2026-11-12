import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Close, type CloseProps } from "../../index";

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
    expect(close.style.aspectRatio).toBe("1 / 1");
    expect(close.style.width).toBe("var(--dn-size-current-height)");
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
        expect(screen.getByRole("button", { name }).style.width).toBe(
          "var(--dn-size-current-height)",
        );
      });
      expect(
        screen.getByRole("button", { name: "Small close" }).dataset.dnSize,
      ).toBe("sm");
      expect(
        screen.getByRole("button", { name: "Large close" }).dataset.dnSize,
      ).toBe("lg");
    },
  );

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
