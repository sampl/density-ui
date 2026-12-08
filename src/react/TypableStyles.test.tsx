import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, NumberInput, Textarea } from "./index";

const darkFilledTreatmentCases = [
  ["primary", "input", "Dark primary input"],
  ["secondary", "input", "Dark secondary input"],
  ["primary", "textarea", "Dark primary textarea"],
  ["secondary", "textarea", "Dark secondary textarea"],
] as const;

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = [
    ...["light", "dark"].map((mode) =>
      readFileSync(`src/theme/themes/density-modern-${mode}.css`, "utf8"),
    ),
    readFileSync("src/core/styles/typable.css", "utf8"),
  ].join("\n");
  document.head.append(style);
});

describe("typable styles", () => {
  it("replaces the resting edge with one inset focus outline", () => {
    const typableCss = readFileSync("src/core/styles/typable.css", "utf8");
    const base = typableCss.match(
      /:where\(\[data-dn-typable\]:not\(\[data-dn-clickable\]\)\)\s*\{([^}]+)\}/,
    )?.[1];
    const focus = typableCss.match(
      /:where\(\[data-dn-typable\]:not\(\[data-dn-clickable\]\)\):focus-visible\s*\{([^}]+)\}/,
    )?.[1];

    expect(base).toContain("outline-color: transparent;");
    const transition = base?.match(/transition:([^;]+);/)?.[1];
    expect(transition).not.toContain("border-color");
    expect(transition).not.toContain("outline-color");
    expect(transition).toContain("background-color 120ms ease");
    expect(transition).toMatch(/(?:^|,)\s*color 120ms ease/);
    expect(transition).toContain("var(--dn-reveal-transition, opacity 0s)");
    expect(base).toContain("border: 1px solid var(--dn-typable-border)");
    expect(focus).toContain("outline: 1px solid var(--dn-color-focus)");
    expect(focus).toContain("outline-offset: -1px");
    expect(focus).toContain("border-color: transparent");
    expect(focus).not.toContain("background-image:");
    expect(focus).not.toContain("box-shadow:");
  });
  it("keeps framed text and number inputs to one flush focus outline", () => {
    render(
      <>
        <Input
          aria-label="Search"
          value=""
          onChange={() => {}}
          childrenStart="Find"
        />
        <NumberInput
          label="Width"
          value={12}
          onValueChange={() => {}}
          childrenEnd="px"
        />
      </>,
    );
    for (const name of ["Search", "Width"]) {
      expect(
        screen
          .getByRole("textbox", { name })
          .closest(".dn-base-ui-input-frame"),
      ).toBeTruthy();
    }
    const styles = readFileSync("src/react/shared/InputFrame.css", "utf8");
    const focus = styles.match(
      /\.dn-base-ui-input-frame:has\(> input:focus-visible\)\s*\{([^}]+)\}/,
    )?.[1];
    expect(focus).toContain("outline: 1px solid var(--dn-color-focus)");
    expect(focus).toContain("outline-offset: -1px");
    expect(focus).toContain("border-color: transparent");
    expect(focus).not.toContain("--dn-typable-border:");
  });
  it("keeps an invalid framed input's error hue in its focused perimeter", () => {
    render(
      <Input
        label="Domain"
        value="density"
        readOnly
        childrenEnd=".com"
        errorMessage="Choose another domain"
      />,
    );
    const input = screen.getByRole("textbox", { name: "Domain" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.closest(".dn-base-ui-input-frame")).toBeTruthy();
    const styles = readFileSync("src/react/shared/InputFrame.css", "utf8");
    const invalidFocus = styles.match(
      /\.dn-base-ui-input-frame:has\(> input\[aria-invalid="true"\]:focus-visible\)\s*\{([^}]+)\}/,
    )?.[1];
    expect(invalidFocus).toContain("border-color: transparent");
    expect(invalidFocus).toContain(
      "outline-color: var(--dn-color-red-foreground)",
    );
  });
  it("uses the inherited tier with a primary fallback for the local filled recipe", () => {
    const typableCss = readFileSync("src/core/styles/typable.css", "utf8");

    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-normal-background,\s*var\(--dn-color-typable-primary-normal-background\)\s*\)/,
    );
    expect(typableCss).toMatch(
      /--dn-typable-normal-background:\s*color-mix\(\s*in srgb,\s*var\(--dn-color-typable-primary-normal-background\)\s*var\(--dn-emphasis-primary-strength, 100%\),\s*var\(--dn-color-typable-secondary-normal-background\)/,
    );
  });

  it("resolves focus and disabled channels without self-referential aliases", () => {
    const typableCss = readFileSync("src/core/styles/typable.css", "utf8");

    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-focus-background,\s*var\(--dn-color-typable-primary-focus-background\)/,
    );
    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-disabled-background,\s*var\(--dn-color-typable-primary-disabled-background\)/,
    );
    expect(typableCss).not.toContain(
      "var(--dn-typable-focus-background, var(--dn-typable-background))",
    );
    expect(typableCss).not.toContain(
      "var(--dn-typable-disabled-border, var(--dn-typable-border))",
    );
  });

  it("keeps a parent emphasis available to an unadorned input", () => {
    render(
      <div data-dn-emphasis="secondary">
        <Input
          aria-label="Inherited emphasis input"
          value=""
          onChange={() => {}}
        />
      </div>,
    );

    const input = screen.getByRole("textbox", {
      name: "Inherited emphasis input",
    });

    expect(input.getAttribute("data-dn-emphasis")).toBeNull();
    expect(input.hasAttribute("data-dn-typable")).toBe(true);
  });

  it("sets appearance on the framed field and leaves tier inheritance intact", () => {
    render(
      <div data-dn-emphasis="secondary">
        <Input
          appearance="ghost"
          aria-label="Ghost field"
          value=""
          onChange={() => {}}
          childrenStart="Find"
        />
      </div>,
    );

    const input = screen.getByRole("textbox", { name: "Ghost field" });
    const frame = input.closest("[data-dn-typable]");
    expect(input.getAttribute("data-dn-appearance")).toBeNull();
    expect(frame?.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(frame?.getAttribute("data-dn-emphasis")).toBeNull();
  });

  it("uses a transparent border for dark primary inputs", () => {
    const themeCss = readFileSync(
      "src/theme/themes/density-modern-dark.css",
      "utf8",
    );
    const darkTheme = themeCss;

    expect(darkTheme).toContain(
      "--dn-color-typable-primary-normal-background: #343a41;",
    );
    expect(darkTheme).toContain(
      "--dn-color-typable-primary-normal-border: transparent;",
    );
  });

  it.each(darkFilledTreatmentCases)(
    "uses the dark filled %s treatment when the palette is on an ancestor for %s",
    (emphasis, controlName, label) => {
      render(
        <div data-dn-theme="density-modern-dark">
          {controlName === "input" ? (
            <Input
              aria-label={label}
              emphasis={emphasis}
              value=""
              onChange={() => {}}
            />
          ) : (
            <Textarea
              aria-label={label}
              emphasis={emphasis}
              value=""
              onChange={() => {}}
            />
          )}
        </div>,
      );

      const control = screen.getByRole("textbox", { name: label });

      expect(control.hasAttribute("data-dn-typable")).toBe(true);
    },
  );

  it.each(darkFilledTreatmentCases)(
    "uses the dark filled %s treatment when the palette is on the control for %s",
    (emphasis, controlName, label) => {
      render(
        controlName === "input" ? (
          <Input
            aria-label={label}
            data-dn-theme="density-modern-dark"
            emphasis={emphasis}
            value=""
            onChange={() => {}}
          />
        ) : (
          <Textarea
            aria-label={label}
            data-dn-theme="density-modern-dark"
            emphasis={emphasis}
            value=""
            onChange={() => {}}
          />
        ),
      );

      const control = screen.getByRole("textbox", { name: label });

      expect(control.hasAttribute("data-dn-typable")).toBe(true);
    },
  );
});
