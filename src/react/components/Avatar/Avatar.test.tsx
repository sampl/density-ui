import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityColors } from "../../../core/index";
import { Avatar } from "../../index";

describe("Avatar", () => {
  it("inherits its surrounding size when omitted", () => {
    render(
      <div data-dn-size="lg">
        <Avatar alt="Sam" fallback="S" />
      </div>,
    );

    expect(
      screen.getByText("S").parentElement?.hasAttribute("data-dn-size"),
    ).toBe(false);
  });

  it("accepts shared Density sizes", () => {
    render(<Avatar alt="Sam" fallback="S" size="xl" />);

    expect(
      screen.getByText("S").parentElement?.getAttribute("data-dn-size"),
    ).toBe("xl");
  });

  it("adds a colored border only while a color is provided", () => {
    const { rerender } = render(
      <Avatar
        alt="Sam"
        fallback="S"
        color="purple"
        style={() => ({ marginLeft: 4 })}
      />,
    );
    const avatar = screen.getByText("S").parentElement;

    expect(avatar?.style.borderColor).toBe(
      "var(--dn-color-current-foreground)",
    );
    expect(avatar?.getAttribute("data-dn-color")).toBe("purple");
    expect(avatar?.style.borderStyle).toBe("solid");
    expect(avatar?.style.borderWidth).toBe("2px");
    expect(avatar?.style.marginLeft).toBe("4px");
    expect(avatar?.hasAttribute("color")).toBe(false);

    rerender(<Avatar alt="Sam" fallback="S" />);

    expect(avatar?.style.borderColor).toBe("");
    expect(avatar?.hasAttribute("data-dn-color")).toBe(false);
    expect(avatar?.style.borderStyle).toBe("");
    expect(avatar?.style.borderWidth).toBe("");
  });

  it.each(densityColors)("uses the theme’s %s color for the ring", (color) => {
    render(<Avatar alt="Sam" fallback="S" color={color} />);

    const ring = screen.getByText("S").parentElement;
    expect(ring?.getAttribute("data-dn-color")).toBe(color);
    expect(ring?.style.borderColor).toBe("var(--dn-color-current-foreground)");
  });

  it("rounds an image within the ring using the shared full radius", () => {
    const complete = vi
      .spyOn(HTMLImageElement.prototype, "complete", "get")
      .mockReturnValue(true);
    const naturalWidth = vi
      .spyOn(HTMLImageElement.prototype, "naturalWidth", "get")
      .mockReturnValue(32);

    try {
      const { rerender } = render(
        <Avatar alt="Sam" fallback="S" src="/avatar.webp" color="blue" />,
      );
      expect(
        screen.getByRole("img", { name: "Sam" }).getAttribute("data-dn-radius"),
      ).toBe("full");

      rerender(<Avatar alt="Sam" fallback="S" src="/avatar.webp" />);
      expect(
        screen.getByRole("img", { name: "Sam" }).hasAttribute("data-dn-radius"),
      ).toBe(false);
    } finally {
      complete.mockRestore();
      naturalWidth.mockRestore();
    }
  });

  it("sets ring spacing at the nearest Density size scope", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Avatar/Avatar.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { container } = render(
        <div data-dn-size="3xl">
          <Avatar alt="Sam" fallback="A" color="success" />
          <Avatar alt="Sam" fallback="B" color="success" size="md" />
          <Avatar alt="Sam" fallback="C" color="success" size="lg" />
          <Avatar alt="Sam" fallback="D" size="lg" />
        </div>,
      );
      const scope = container.firstElementChild!;
      const inherited = screen.getByText("A").parentElement!;
      const medium = screen.getByText("B").parentElement!;
      const large = screen.getByText("C").parentElement!;
      const uncolored = screen.getByText("D").parentElement!;

      expect(
        getComputedStyle(scope).getPropertyValue("--dn-avatar-ring-gap"),
      ).toBe("1px");
      expect(inherited.hasAttribute("data-dn-size")).toBe(false);
      expect(
        getComputedStyle(medium).getPropertyValue("--dn-avatar-ring-gap"),
      ).toBe("0px");
      expect(
        getComputedStyle(large).getPropertyValue("--dn-avatar-ring-gap"),
      ).toBe("1px");
      expect(getComputedStyle(large).backgroundClip).toBe("content-box");
      expect(getComputedStyle(uncolored).backgroundClip).not.toBe(
        "content-box",
      );
    } finally {
      style.remove();
    }
  });
});
