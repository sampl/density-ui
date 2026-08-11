import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Panel } from "./index";

describe("Panel", () => {
  it("renders Panel Density layout contracts", () => {
    const { container } = render(
      <Panel border direction="row" layer={2} size="xl">
        Panel content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-level")).toBe("2");
    expect(panel.getAttribute("data-dn-size")).toBe("xl");
    expect(panel.style.flexDirection).toBe("row");
    expect(panel.style.outline).toContain("1px");
  });
});
