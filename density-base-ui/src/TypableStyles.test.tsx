import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, Textarea } from "./index";

const darkFilledTreatmentCases = [
  ["primary", "input", "Dark primary input"],
  ["secondary", "input", "Dark secondary input"],
  ["primary", "textarea", "Dark primary textarea"],
  ["secondary", "textarea", "Dark secondary textarea"],
] as const;

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = [
    readFileSync("../density-css/src/themes/density-modern.css", "utf8"),
    readFileSync("../density-css/src/typable.css", "utf8"),
  ].join("\n");
  document.head.append(style);
});

describe("typable styles", () => {
  it("uses a stable surface fallback and leaves emphasis aliases inheritable", () => {
    const typableCss = readFileSync("../density-css/src/typable.css", "utf8");
    const typableBaseRule = typableCss.split(
      ':where([data-dn-emphasis="primary"])',
    )[0];

    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-normal-background,\s*var\(--dn-color-surface\)\s*\)/,
    );
    expect(typableBaseRule).not.toContain("--dn-typable-normal-background:");
  });

  it("resolves focus and disabled channels without self-referential aliases", () => {
    const typableCss = readFileSync("../density-css/src/typable.css", "utf8");

    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-focus-background,\s*var\(\s*--dn-typable-normal-background,/,
    );
    expect(typableCss).toMatch(
      /--dn-typable-background:\s*var\(\s*--dn-typable-disabled-background,\s*var\(\s*--dn-typable-normal-background,/,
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

  it("uses the translucent border fallback for dark primary inputs", () => {
    const themeCss = readFileSync(
      "../density-css/src/themes/density-modern.css",
      "utf8",
    );
    const darkTheme = themeCss.split(':where([data-dn-color-mode="dark"])')[1];

    expect(darkTheme).toContain(
      "--dn-color-typable-primary-normal-background: var(--dn-color-surface-hover)",
    );
    expect(darkTheme).toContain(
      "--dn-color-typable-primary-normal-border: var(--dn-color-border-translucent);",
    );
  });

  it.each(darkFilledTreatmentCases)(
    "uses the dark filled %s treatment when color mode is on an ancestor for %s",
    (emphasis, controlName, label) => {
      render(
        <div data-dn-color-mode="dark">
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
    "uses the dark filled %s treatment when color mode is on the control for %s",
    (emphasis, controlName, label) => {
      render(
        controlName === "input" ? (
          <Input
            aria-label={label}
            data-dn-color-mode="dark"
            emphasis={emphasis}
            value=""
            onChange={() => {}}
          />
        ) : (
          <Textarea
            aria-label={label}
            data-dn-color-mode="dark"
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
