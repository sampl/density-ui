import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { Separator } from "../../index";

describe("Separator", () => {
  it("renders a horizontal separator with the separator presentation by default", () => {
    render(<Separator />);

    const separator = screen.getByRole("separator");
    expect(separator.classList.contains("dn-base-ui-separator")).toBe(true);
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal");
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
      /\.dn-base-ui-separator\s*\{[^}]*border:\s*0;[^}]*background:\s*var\(--dn-color-border-translucent\);/s,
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
