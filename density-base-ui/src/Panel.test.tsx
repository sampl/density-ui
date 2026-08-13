import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { densityGaps, densityPaddings } from "density-css/contract";
import { Panel } from "./index";

describe("Panel", () => {
  it("renders Panel Density layout contracts", () => {
    const { container } = render(
      <Panel border depth="2" orientation="horizontal" size="xl">
        Panel content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-depth")).toBe("2");
    expect(panel.getAttribute("data-dn-size")).toBe("xl");
    expect(panel.getAttribute("data-dn-padding")).toBe("md");
    expect(panel.getAttribute("data-dn-presentation")).toBe("panel");
    expect(panel.hasAttribute("data-dn-border")).toBe(true);
    expect(panel.style.flexDirection).toBe("row");
    expect(panel.style.boxShadow).toBe("");
  });

  it("renders an explicit flush layout without a border", () => {
    const { container } = render(
      <Panel border={false} padding="none">
        Status content
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-padding")).toBe("none");
    expect(panel.hasAttribute("data-dn-border")).toBe(false);
    expect(panel.style.padding).toBe("var(--dn-size-control-pad)");
  });

  it("defaults to depth 1", () => {
    const { container } = render(<Panel />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-depth")).toBe("1");
    expect(panel.hasAttribute("data-dn-size")).toBe(false);
    expect(panel.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(panel.hasAttribute("data-dn-border")).toBe(false);
    expect(panel.style.flexDirection).toBe("column");
  });

  it("uses explicit size and emphasis as descendant presentation scopes", () => {
    const { container } = render(<Panel emphasis="primary" size="lg" />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-size")).toBe("lg");
    expect(panel.getAttribute("data-dn-emphasis")).toBe("primary");
  });

  it("uses a vertical orientation when explicitly requested", () => {
    const { container } = render(<Panel orientation="vertical" />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.style.flexDirection).toBe("column");
  });

  it.each(densityPaddings)(
    "resolves %s padding independently from its size",
    (padding) => {
      const { container } = render(<Panel padding={padding} size="xs" />);

      const panel = container.firstElementChild as HTMLElement;
      expect(panel.getAttribute("data-dn-padding")).toBe(padding);
      expect(panel.style.padding).toBe("var(--dn-size-control-pad)");
    },
  );

  it.each(densityGaps)("renders an explicit %s gap", (gap) => {
    const { container } = render(<Panel gap={gap} />);

    const panel = container.firstElementChild as HTMLElement;
    expect(panel.getAttribute("data-dn-gap")).toBe(gap);
    expect(panel.style.gap).toBe("");
  });

  it("renders a visible title and native title attribute separately", () => {
    const { container, getByText } = render(
      <Panel title="Project summary" nativeTitle="Project tooltip">
        <span>Three tasks are ready for review.</span>
      </Panel>,
    );

    const panel = container.firstElementChild as HTMLElement;
    const title = getByText("Project summary");
    const body = getByText("Three tasks are ready for review.");
    expect(panel.getAttribute("title")).toBe("Project tooltip");
    expect(title.getAttribute("data-dn-presentation")).toBe("label");
    expect(title.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(title.compareDocumentPosition(body)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it("uses ScrollArea for explicitly scrollable content", () => {
    const { getByText } = render(
      <Panel scroll style={{ height: 120 }}>
        Scrollable panel content
      </Panel>,
    );

    expect(
      getByText("Scrollable panel content").closest(".dn-base-ui-scroll-area"),
    ).not.toBeNull();
  });

  it("uses a horizontal ScrollArea in horizontal layouts", () => {
    const { getByText } = render(
      <Panel scroll orientation="horizontal" style={{ width: 120 }}>
        Horizontal scrollable content
      </Panel>,
    );

    expect(
      getByText("Horizontal scrollable content").closest(
        ".dn-base-ui-scroll-area-horizontal",
      ),
    ).not.toBeNull();
  });
});
