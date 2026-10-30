import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Content } from "../../index";

describe("Content", () => {
  it("exports the public component", () => expect(Content).toBeDefined());

  it("marks its prose root for component-owned typography", () => {
    render(<Content>Read me</Content>);

    expect(
      screen.getByText("Read me").classList.contains("dn-base-ui-content"),
    ).toBe(true);
  });

  it("uses the inherited step-down typography pair for inline code", () => {
    const contentStyles = readFileSync(
      "./src/react/components/Content/Content.css",
      "utf8",
    );

    expect(contentStyles).toMatch(
      /\.dn-base-ui-content :is\(code, kbd, samp\)\s*\{[^}]*font-size: var\(--dn-size-step-down-font\);[^}]*line-height: var\(--dn-size-step-down-line\);/s,
    );
  });

  it("keeps the component-owned code block radius", () => {
    const contentStyles = readFileSync(
      "./src/react/components/Content/Content.css",
      "utf8",
    );

    expect(contentStyles).toMatch(
      /\.dn-base-ui-content pre\s*\{[^}]*border-radius:\s*var\(--dn-radius-control\);/s,
    );
  });
});
