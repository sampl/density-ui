import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { Separator, setDensityDebugMode } from "../../index";

describe("Separator", () => {
  it("shares the regular border color with View outlines and edges", () => {
    const surfaceStyles = readFileSync("src/core/styles/internal.css", "utf8");
    const separatorStyles = readFileSync(
      "src/react/components/Separator/Separator.css",
      "utf8",
    );

    expect(surfaceStyles).toMatch(
      /\[data-dn-border="border"\][^}]*outline:\s*1px solid var\(--dn-color-border\);/s,
    );
    for (const edge of [
      "block-start",
      "block-end",
      "inline-start",
      "inline-end",
    ]) {
      expect(surfaceStyles).toMatch(
        new RegExp(
          `border-${edge}:\\s*1px solid[^;]*var\\(--dn-color-border\\)`,
        ),
      );
    }
    expect(separatorStyles).toMatch(/background:\s*var\(--dn-color-border\);/);
  });

  it("colors horizontal and vertical hairlines in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Separator/Separator.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <>
          <Separator render={<hr />} />
          <Separator orientation="vertical" />
        </>,
      );
      const separators = screen.getAllByRole("separator");
      const backgrounds = () =>
        separators.map((separator) => getComputedStyle(separator).background);
      const normal = backgrounds();
      expect(normal).toEqual(separators.map(() => "var(--dn-color-border)"));

      setDensityDebugMode(true);
      expect(backgrounds()).toEqual(
        separators.map(() => "var(--dn-color-debug)"),
      );

      setDensityDebugMode(false);
      expect(backgrounds()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("renders a horizontal separator with the separator presentation by default", () => {
    render(<Separator />);

    const separator = screen.getByRole("separator");
    expect(separator.classList.contains("dn-base-ui-separator")).toBe(true);
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal");
    expect(separator.getAttribute("data-dn-separator-gap")).toBe("none");
  });

  it.each(["none", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const)(
    "supports %s spacing around the separator",
    (gap) => {
      render(<Separator gap={gap} />);

      expect(
        screen.getByRole("separator").getAttribute("data-dn-separator-gap"),
      ).toBe(gap);
    },
  );

  it("spaces separators perpendicular to their hairline", () => {
    const separatorStyles = readFileSync(
      "./src/react/components/Separator/Separator.css",
      "utf8",
    );

    expect(separatorStyles).toMatch(
      /\[aria-orientation="horizontal"\]\s*\{\s*margin-inline:\s*0;/s,
    );
    expect(separatorStyles).toMatch(
      /\[aria-orientation="vertical"\]\s*\{\s*margin-block:\s*0;/s,
    );
    expect(separatorStyles).toMatch(
      /\[data-dn-separator-gap="lg"\]\s*\{\s*margin:\s*1rem;/s,
    );
  });

  it("supports vertical separators", () => {
    render(<Separator orientation="vertical" />);

    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
  });

  it("uses a full-height hairline for vertical separators", () => {
    const separatorStyles = readFileSync(
      "./src/react/components/Separator/Separator.css",
      "utf8",
    );

    expect(separatorStyles).toMatch(
      /\.dn-base-ui-separator\[aria-orientation="vertical"\]\s*\{[^}]*align-self:\s*stretch;[^}]*width:\s*1px;[^}]*height:\s*auto/s,
    );
  });

  it("resets native borders so its background hairline stays consistent", () => {
    const separatorStyles = readFileSync(
      "./src/react/components/Separator/Separator.css",
      "utf8",
    );

    expect(separatorStyles).toMatch(
      /\.dn-base-ui-separator\s*\{[^}]*border:\s*0;[^}]*background:\s*var\(--dn-color-border\);/s,
    );
  });

  it("forwards its ref and native div attributes", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Separator ref={ref} className="custom-separator" id="section-break" />,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.classList.contains("custom-separator")).toBe(true);
    expect(ref.current?.getAttribute("id")).toBe("section-break");
  });
});
