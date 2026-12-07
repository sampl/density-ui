import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { densityColors } from "../../../core/index";
import { Avatar } from "../../index";

describe("Avatar", () => {
  it.each([
    ["light", "#f3f4f6", "rgb(243, 244, 246)", "#ffffff"],
    ["dark", "#343a41", "rgb(52, 58, 65)", "#24282d"],
  ])(
    "gives fallback initials the %s theme's distinct item fill",
    (_, fill, expected, pageBackground) => {
      const style = document.createElement("style");
      // JSDOM does not resolve custom properties inside background shorthands.
      style.textContent = readFileSync(
        "src/react/components/Avatar/Avatar.css",
        "utf8",
      ).replaceAll("var(--dn-color-item)", fill);
      document.head.append(style);

      try {
        render(
          <div style={{ backgroundColor: pageBackground }}>
            <Avatar alt="Sam" fallback="S" />
            <Avatar alt="Maya" fallback="MC" color="blue" />
          </div>,
        );

        for (const initials of ["S", "MC"]) {
          expect(
            getComputedStyle(screen.getByText(initials)).backgroundColor,
          ).toBe(expected);
          const avatar = screen.getByText(initials).parentElement!;
          expect(getComputedStyle(avatar).backgroundColor).toBe(expected);
          expect(
            getComputedStyle(avatar.parentElement!).backgroundColor,
          ).not.toBe(expected);
        }
      } finally {
        style.remove();
      }
    },
  );

  it("paints the item fill behind a loaded transparent image", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Avatar/Avatar.css",
      "utf8",
    ).replaceAll("var(--dn-color-item)", "#123456");
    document.head.append(style);
    const complete = vi
      .spyOn(HTMLImageElement.prototype, "complete", "get")
      .mockReturnValue(true);
    const naturalWidth = vi
      .spyOn(HTMLImageElement.prototype, "naturalWidth", "get")
      .mockReturnValue(64);

    try {
      render(
        <Avatar
          alt="Company logo"
          fallback="C"
          src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>'
          color="blue"
        />,
      );
      const image = screen.getByRole("img", { name: "Company logo" });

      expect(screen.queryByText("C")).toBeNull();
      expect(getComputedStyle(image).backgroundColor).toBe("rgba(0, 0, 0, 0)");
      expect(getComputedStyle(image.parentElement!).backgroundColor).toBe(
        "rgb(18, 52, 86)",
      );
      expect(getComputedStyle(image.parentElement!).backgroundClip).toBe(
        "content-box",
      );
    } finally {
      style.remove();
      complete.mockRestore();
      naturalWidth.mockRestore();
    }
  });

  it("renders corner content without changing the avatar root", () => {
    const ref = createRef<HTMLSpanElement>();
    const { rerender } = render(
      <Avatar
        ref={ref}
        alt="Sam"
        fallback="S"
        className="profile-avatar"
        style={{ marginLeft: 4 }}
        childrenStart={<span>Team</span>}
        childrenEnd={<span>Online</span>}
      />,
    );
    const avatar = screen.getByText("S").parentElement!;

    expect(ref.current).toBe(avatar);
    expect(avatar.classList.contains("profile-avatar")).toBe(true);
    expect(avatar.style.marginLeft).toBe("4px");
    expect(screen.getByText("Team").parentElement?.className).toBe(
      "dn-base-ui-avatar-start",
    );
    expect(screen.getByText("Online").parentElement?.className).toBe(
      "dn-base-ui-avatar-end",
    );
    expect(avatar.hasAttribute("childrenStart")).toBe(false);
    expect(avatar.hasAttribute("childrenEnd")).toBe(false);

    rerender(<Avatar alt="Sam" fallback="S" />);
    expect(screen.queryByText("Team")).toBeNull();
    expect(screen.queryByText("Online")).toBeNull();
  });

  it.each([
    ["light base", undefined, "#ffffff", "rgb(255, 255, 255)"],
    ["dark base", undefined, "#24282d", "rgb(36, 40, 45)"],
    ["light recessed", -1, "#f9fafb", "rgb(249, 250, 251)"],
    ["dark raised", 1, "#2b3036", "rgb(43, 48, 54)"],
  ])(
    "gives both corners the surrounding %s background",
    (_, depth, fill, expected) => {
      const style = document.createElement("style");
      // Resolve the inherited fill for JSDOM, which cannot evaluate CSS variables.
      style.textContent = readFileSync(
        "src/react/components/Avatar/Avatar.css",
        "utf8",
      )
        .replaceAll(
          "var(--dn-color-depth-current, var(--dn-color-depth-0))",
          String(fill),
        )
        .replaceAll("var(--dn-color-item)", "#123456");
      document.head.append(style);

      try {
        render(
          <div data-dn-depth={depth}>
            <Avatar
              alt="Sam"
              fallback="S"
              childrenStart={<span>Team</span>}
              childrenEnd={<span>Online</span>}
            />
          </div>,
        );

        expect(getComputedStyle(screen.getByText("S")).backgroundColor).toBe(
          "rgb(18, 52, 86)",
        );
        for (const text of ["Team", "Online"]) {
          const corner = screen.getByText(text).parentElement!;
          expect(getComputedStyle(corner).backgroundColor).toBe(expected);
          expect(corner.getAttribute("data-dn-radius")).toBe("full");
          expect(corner.hasAttribute("data-dn-depth")).toBe(false);
        }
      } finally {
        style.remove();
      }
    },
  );

  it("positions corner content outside the circular clipping boundary", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Avatar/Avatar.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <Avatar
          alt="Sam"
          fallback="S"
          color="success"
          childrenStart={<span>Team</span>}
          childrenEnd={<span>Online</span>}
        />,
      );
      const avatar = screen.getByText("S").parentElement!;
      const start = getComputedStyle(screen.getByText("Team").parentElement!);
      const end = getComputedStyle(screen.getByText("Online").parentElement!);

      expect(getComputedStyle(avatar).position).toBe("relative");
      expect(getComputedStyle(avatar).overflow).toBe("visible");
      expect(start.position).toBe("absolute");
      expect(start.top).toBe("0px");
      expect(start.left).toBe("0px");
      expect(start.padding).toBe("2px");
      expect(start.margin).toBe("calc(-2px * var(--dn-avatar-scale, 1))");
      expect(end.position).toBe("absolute");
      expect(end.bottom).toBe("0px");
      expect(end.right).toBe("0px");
      expect(end.padding).toBe("2px");
      expect(end.margin).toBe("calc(-2px * var(--dn-avatar-scale, 1))");
      expect(screen.getByText("S").getAttribute("data-dn-radius")).toBe("full");
      expect(getComputedStyle(screen.getByText("S")).overflow).toBe("hidden");
    } finally {
      style.remove();
    }
  });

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
    expect(avatar?.style.borderWidth).toBe(
      "calc(2px * var(--dn-avatar-scale, 1))",
    );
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

  it("rounds images with and without a ring using the shared full radius", () => {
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
        screen.getByRole("img", { name: "Sam" }).getAttribute("data-dn-radius"),
      ).toBe("full");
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
      for (const avatar of [large, uncolored]) {
        expect(getComputedStyle(avatar).gridTemplate).toBe(
          "minmax(0, 1fr) / minmax(0, 1fr)",
        );
      }
    } finally {
      style.remove();
    }
  });
});
