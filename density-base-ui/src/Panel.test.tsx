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
    expect(panel.style.boxShadow).toContain("inset 0 0 0 1px");
  });

  it("renders optional padding and side border contracts", () => {
    const { container } = render(
      <Panel border="bottom" padding={false}>
        Status content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.style.padding).toBe("");
    expect(panel.style.boxShadow).toContain("inset 0 -1px 0 0");
  });
});
