import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { ResizeRail } from "../index";

describe("ResizeRail", () => {
  it("renders a decorative vertical rail by default", () => {
    const { container } = render(<ResizeRail />);

    const rail = container.firstElementChild as HTMLElement;
    expect(rail.classList.contains("dn-base-ui-resize-rail")).toBe(true);
    expect(rail.getAttribute("aria-hidden")).toBe("true");
    expect(rail.getAttribute("data-dn-resize-rail-orientation")).toBe(
      "vertical",
    );
    expect(
      rail.querySelector(".dn-base-ui-resize-rail__target"),
    ).toBeInstanceOf(HTMLDivElement);
  });

  it("supports horizontal rails between stacked panels", () => {
    const { container } = render(<ResizeRail orientation="horizontal" />);

    expect(
      (container.firstElementChild as HTMLElement).getAttribute(
        "data-dn-resize-rail-orientation",
      ),
    ).toBe("horizontal");
  });

  it("forwards its ref and native div attributes", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ResizeRail ref={ref} className="custom-rail" id="panel-rail" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.classList.contains("custom-rail")).toBe(true);
    expect(ref.current?.getAttribute("id")).toBe("panel-rail");
  });

  it("uses a zero-width wrapper with an overflowing hover target", () => {
    const resizeRailStyles = readFileSync(
      "./src/ResizeRail/ResizeRail.css",
      "utf8",
    );

    expect(resizeRailStyles).toMatch(
      /\.dn-base-ui-resize-rail\s*\{[^}]*width:\s*0px;[^}]*min-width:\s*0px/s,
    );
    expect(resizeRailStyles).toMatch(
      /\.dn-base-ui-resize-rail__target\s*\{[^}]*inset-inline-start:\s*50%;[^}]*width:\s*3px;[^}]*transform:\s*translateX\(-50%\)/s,
    );
    expect(resizeRailStyles).toMatch(
      /\.dn-base-ui-resize-rail:hover\s+\.dn-base-ui-resize-rail__target\s*\{[^}]*background:\s*var\(--dn-color-border\)/s,
    );
    expect(resizeRailStyles).toMatch(
      /data-dn-resize-rail-orientation="horizontal"\]\s+\.dn-base-ui-resize-rail__target\s*\{[^}]*height:\s*3px/s,
    );
    expect(resizeRailStyles).not.toContain("__grip");
    expect(
      readFileSync("./src/ResizeRail/ResizeRail.tsx", "utf8"),
    ).not.toContain("lucide-react");
  });
});
