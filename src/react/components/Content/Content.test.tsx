import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Content } from "../../index";

describe("Content", () => {
  it("exports the public component", () => expect(Content).toBeDefined());

  it("shares regular dividers with surfaces and reserves strong borders for quotes", () => {
    const contentStyles = readFileSync(
      "./src/react/components/Content/Content.css",
      "utf8",
    );

    expect(contentStyles).toMatch(
      /\.dn-base-ui-content hr\s*\{[^}]*background:\s*var\(--dn-color-border\);/s,
    );
    expect(contentStyles).toMatch(
      /\.dn-base-ui-content :is\(th, td\)\s*\{[^}]*border-bottom:\s*1px solid var\(--dn-color-border\);/s,
    );
    expect(contentStyles).toMatch(
      /\.dn-base-ui-content blockquote\s*\{[^}]*border-left:\s*2px solid var\(--dn-color-border-strong\);/s,
    );
  });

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

  it("gives headings and rules stronger section spacing with flush outer edges", () => {
    const contentStyles = readFileSync(
      "./src/react/components/Content/Content.css",
      "utf8",
    );

    expect(contentStyles).toMatch(
      /:is\(h1, h2, h3, h4, h5, h6\)\s*\{[^}]*margin:\s*calc\(var\(--dn-size-current-gap\) \* 4\) 0\s*calc\(var\(--dn-size-current-gap\) \* 2\);/s,
    );
    expect(contentStyles).toMatch(
      /\.dn-base-ui-content hr\s*\{[^}]*margin:\s*calc\(var\(--dn-size-current-gap\) \* 4\) 0;/s,
    );
    expect(contentStyles).toMatch(
      /\.dn-base-ui-content > :first-child\s*\{\s*margin-top: 0;/,
    );
    expect(contentStyles).toMatch(
      /\.dn-base-ui-content > :last-child\s*\{\s*margin-bottom: 0;/,
    );
    expect(
      contentStyles.indexOf(".dn-base-ui-content > :first-child"),
    ).toBeGreaterThan(contentStyles.indexOf(".dn-base-ui-content hr"));
  });
});
