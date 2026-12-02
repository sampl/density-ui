import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { Badge } from "../../index";

describe("Badge", () => {
  it("uses theme-scaled padding without changing the icon-only target", () => {
    const styles = readFileSync("src/react/components/Badge/Badge.css", "utf8");
    expect(styles).toMatch(
      /\.dn-base-ui-badge\s*\{[^}]*padding:\s*0 var\(--dn-padding-3\);/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-badge\[data-dn-icon-only\]\s*\{[^}]*padding:\s*0;/s,
    );
  });

  it.each([
    ["light", "#f3f4f6", "rgb(243, 244, 246)"],
    ["dark", "#343a41", "rgb(52, 58, 65)"],
  ])("uses the %s theme's neutral item fill", (_, fill, expected) => {
    const style = document.createElement("style");
    // Resolve theme and emphasis inputs; JSDOM retains the resulting color mix.
    style.textContent = readFileSync(
      "src/react/components/Badge/Badge.css",
      "utf8",
    )
      .replaceAll("var(--dn-color-item)", fill)
      .replaceAll(
        "var(--dn-color-clickable-primary-normal-background)",
        "#000000",
      )
      .replaceAll("var(--dn-emphasis-primary-strength, 0%)", "0%");
    document.head.append(style);

    try {
      render(<Badge>Preview</Badge>);
      expect(
        getComputedStyle(screen.getByText("Preview")).backgroundColor,
      ).toBe(`color-mix(in srgb, rgb(0, 0, 0) 0%, ${expected})`);
    } finally {
      style.remove();
    }
  });

  it("exports the public component", () => expect(Badge).toBeDefined());

  it("renders slots around its existing children and before dismissal", () => {
    const onDismiss = vi.fn();
    render(
      <Badge
        childrenStart={<svg aria-label="Start" />}
        childrenEnd={<svg aria-label="End" />}
        dismissable
        onDismiss={onDismiss}
      >
        <strong>Complete</strong>
      </Badge>,
    );

    const badge = screen.getByText("Complete").parentElement!;
    expect(Array.from(badge.children)).toEqual([
      screen.getByLabelText("Start").parentElement,
      screen.getByText("Complete"),
      screen.getByLabelText("End").parentElement,
      screen.getByRole("button", { name: "Close" }),
    ]);
    expect(badge.hasAttribute("childrenStart")).toBe(false);
    expect(badge.hasAttribute("childrenEnd")).toBe(false);
    expect(badge.hasAttribute("data-dn-icon-only")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it.each(["childrenStart", "childrenEnd"] as const)(
    "uses a compact circle for a single %s icon with an accessible name",
    (slot) => {
      render(
        <Badge
          {...{ [slot]: <svg aria-hidden="true" /> }}
          role="img"
          aria-label="Complete"
        />,
      );

      const badge = screen.getByRole("img", { name: "Complete" });
      expect(badge.hasAttribute("data-dn-icon-only")).toBe(true);
      expect(badge.children.length).toBe(1);
    },
  );

  it.each([undefined, null, false, true, ""])(
    "treats empty main children %s as absent",
    (children) => {
      const { container } = render(
        <Badge childrenStart={<svg />}>{children}</Badge>,
      );
      expect(
        container.firstElementChild?.hasAttribute("data-dn-icon-only"),
      ).toBe(true);
    },
  );

  it.each([
    { children: 0 },
    { children: "Complete" },
    { childrenEnd: <svg /> },
    { dismissable: true },
  ])("keeps a pill when another item is present: %j", (props) => {
    const { container } = render(<Badge childrenStart={<svg />} {...props} />);
    expect(container.firstElementChild?.hasAttribute("data-dn-icon-only")).toBe(
      false,
    );
    if (props.children === 0) expect(screen.getByText("0")).toBeTruthy();
  });

  it.each([
    { children: [], iconOnly: true },
    { children: [null, false, "", [undefined, true]], iconOnly: true },
    { children: [null, [0]], iconOnly: false },
    { children: [false, ["Complete"]], iconOnly: false },
  ])(
    "checks array content when inferring its shape: %j",
    ({ children, iconOnly }) => {
      const { container } = render(
        <Badge childrenStart={<svg />}>{children}</Badge>,
      );
      expect(
        container.firstElementChild?.hasAttribute("data-dn-icon-only"),
      ).toBe(iconOnly);
    },
  );

  it("does not render wrappers for slots containing only empty array items", () => {
    const { container } = render(
      <Badge childrenStart={[]} childrenEnd={[null, [false, ""]]} />,
    );
    expect(container.firstElementChild?.children.length).toBe(0);
    expect(container.firstElementChild?.hasAttribute("data-dn-icon-only")).toBe(
      false,
    );
  });

  it("does not add empty slot wrappers or classify an empty badge as icon-only", () => {
    const { container } = render(
      <Badge childrenStart={false} childrenEnd="" />,
    );
    expect(container.firstElementChild?.children.length).toBe(0);
    expect(container.firstElementChild?.hasAttribute("data-dn-icon-only")).toBe(
      false,
    );
  });

  it("reports dismissal only when dismissable", () => {
    const onDismiss = vi.fn();
    render(
      <Badge dismissable onDismiss={onDismiss}>
        Preview
      </Badge>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("applies its component-local anatomy class", () => {
    render(<Badge>Preview</Badge>);

    expect(screen.getByText("Preview").className).toContain("dn-base-ui-badge");
  });

  it("keeps intrinsic width inside a stretching column", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "./src/react/components/Badge/Badge.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span>A longer label</span>
          <Badge>Preview</Badge>
        </div>,
      );

      expect(getComputedStyle(screen.getByText("Preview")).inlineSize).toBe(
        "fit-content",
      );
    } finally {
      style.remove();
    }
  });

  it("renders a semantic status color", () => {
    render(<Badge color="warning">Needs review</Badge>);

    expect(screen.getByText("Needs review").getAttribute("data-dn-color")).toBe(
      "warning",
    );
  });

  it.each([
    ["filled", "primary"],
    ["filled", "secondary"],
    ["outline", "primary"],
    ["ghost", "primary"],
    ["ghost", "secondary"],
    ["ghost", "tertiary"],
  ] as const)(
    "keeps %s appearance and %s emphasis with semantic color",
    (appearance, emphasis) => {
      render(
        <Badge color="warning" appearance={appearance} emphasis={emphasis}>
          Needs review
        </Badge>,
      );

      const badge = screen.getByText("Needs review");
      expect(badge.getAttribute("data-dn-color")).toBe("warning");
      expect(badge.getAttribute("data-dn-emphasis")).toBe(emphasis);
      expect(badge.dataset.dnAppearance).toBe(appearance);
    },
  );

  it("inherits emphasis unless a badge sets it explicitly", () => {
    const { rerender } = render(
      <div data-dn-emphasis="primary">
        <Badge color="warning">Needs review</Badge>
      </div>,
    );

    expect(
      screen.getByText("Needs review").hasAttribute("data-dn-emphasis"),
    ).toBe(false);

    rerender(
      <div data-dn-emphasis="primary">
        <Badge color="warning" appearance="outline" emphasis="primary">
          Needs review
        </Badge>
      </div>,
    );

    expect(
      screen.getByText("Needs review").getAttribute("data-dn-appearance"),
    ).toBe("outline");
    expect(screen.getByText("Needs review").dataset.dnEmphasis).toBe("primary");
  });

  it("uses shared semantic surface aliases for colored badges", () => {
    const badgeStyles = readFileSync(
      "./src/react/components/Badge/Badge.css",
      "utf8",
    );

    expect(badgeStyles).toMatch(
      /\.dn-base-ui-badge\[data-dn-color\]\s*\{[^}]*background: var\(--dn-color-current-surface-background\);[^}]*border-color: var\(--dn-color-current-surface-border\);[^}]*color: var\(--dn-color-current-surface-foreground\);/s,
    );
  });

  it("uses matching resting clickable colors for filled primary badges", () => {
    const badgeStyles = readFileSync(
      "./src/react/components/Badge/Badge.css",
      "utf8",
    );

    expect(badgeStyles).toMatch(
      /\.dn-base-ui-badge:not\([^{}]*\)\s*\{[^}]*background:[^;]*var\(--dn-color-clickable-primary-normal-background\)[^;]*;[^}]*color:[^;]*var\(--dn-color-clickable-primary-normal-foreground\)/s,
    );
  });

  it("uses inherited step-down typography with normal font weight", () => {
    const badgeStyles = readFileSync(
      "./src/react/components/Badge/Badge.css",
      "utf8",
    );

    expect(badgeStyles).toMatch(
      /\.dn-base-ui-badge\s*\{[^}]*font-size: var\(--dn-size-step-down-font\);[^}]*font-weight: 400;[^}]*line-height: var\(--dn-size-step-down-line\);/s,
    );
  });
});
