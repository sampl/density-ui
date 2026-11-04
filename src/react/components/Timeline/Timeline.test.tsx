import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { Timeline } from "../../index";

describe("Timeline", () => {
  it("uses step-down color for standalone slot icons", () => {
    const styles = readFileSync(
      "./src/react/components/Timeline/Timeline.css",
      "utf8",
    );
    const iconRule = styles.match(
      /([^{}]+)\{\s*color: var\(--dn-color-text-step-down\);\s*\}/,
    );
    expect(iconRule).not.toBeNull();

    const { container } = render(
      <Timeline
        items={[
          {
            id: "build",
            title: "Build",
            childrenStart: <svg data-testid="marker" />,
            childrenEnd: <svg data-testid="trailing" />,
          },
          {
            id: "deploy",
            title: "Deploy",
            color: "success",
            childrenStart: <svg />,
            childrenEnd: <svg />,
          },
        ]}
      />,
    );
    expect([...container.querySelectorAll(iconRule![1].trim())]).toEqual([
      screen.getByTestId("marker"),
      screen.getByTestId("trailing"),
    ]);
  });

  it("keeps title typography and foreground in Timeline-owned CSS", () => {
    const timelineStyles = readFileSync(
      "./src/react/components/Timeline/Timeline.css",
      "utf8",
    );

    expect(timelineStyles).toMatch(
      /\.dn-base-ui-timeline-title\s*\{[^}]*color:\s*var\(--dn-color-text\);/s,
    );
    expect(timelineStyles).toContain("font-size: var(--dn-size-current-font)");
  });

  it("keeps colored events foreground-only without a border", () => {
    const timelineStyles = readFileSync(
      "./src/react/components/Timeline/Timeline.css",
      "utf8",
    );

    expect(timelineStyles).toMatch(
      /\.dn-base-ui-timeline-item\[data-dn-color\]\s*\{[^}]*padding:/s,
    );
    expect(timelineStyles).not.toMatch(
      /\.dn-base-ui-timeline-item\[data-dn-color\]\s*\{[^}]*outline:/s,
    );
    expect(timelineStyles).not.toMatch(
      /\.dn-base-ui-timeline-item\[data-dn-color\]\s*\{[^}]*background:/s,
    );
  });

  it("replaces the marker dot when childrenStart is text", () => {
    const { container } = render(
      <Timeline
        aria-label="Activity"
        items={[{ id: "build", title: "Build", childrenStart: "1" }]}
      />,
    );

    const marker = container.querySelector(".dn-base-ui-timeline-marker");
    expect(marker?.textContent).toBe("1");
    expect(screen.getByText("Build")).toBeTruthy();
  });

  it("uses a size-aware Indicator for the default marker", () => {
    const { container } = render(
      <Timeline
        aria-label="Activity"
        items={[{ id: "build", title: "Build" }]}
        size="2xl"
      />,
    );

    expect(
      container
        .querySelector(".dn-base-ui-timeline-marker .dn-base-ui-indicator")
        ?.getAttribute("data-dn-size"),
    ).toBe("2xl");
  });

  it("keeps uncolored items and their default markers neutral", () => {
    const { container } = render(
      <Timeline
        aria-label="Activity"
        items={[{ id: "build", title: "Build" }]}
      />,
    );

    const item = container.querySelector(".dn-base-ui-timeline-item");
    const indicator = container.querySelector(
      ".dn-base-ui-timeline-marker .dn-base-ui-indicator",
    );

    expect(item?.hasAttribute("data-dn-color")).toBe(false);
    expect(item?.hasAttribute("data-dn-radius")).toBe(false);
    expect(indicator?.hasAttribute("data-dn-color")).toBe(false);
  });

  it("renders semantic status color on timeline items and default markers", () => {
    const { container } = render(
      <Timeline
        aria-label="Activity"
        items={[{ id: "deploy", title: "Deploy", color: "success" }]}
      />,
    );

    const item = container.querySelector(".dn-base-ui-timeline-item");
    const indicator = container.querySelector(
      ".dn-base-ui-timeline-marker .dn-base-ui-indicator",
    );

    expect(item?.getAttribute("data-dn-color")).toBe("success");
    expect(indicator?.getAttribute("data-dn-color")).toBe("success");
  });

  it("adds connector hairlines only when requested", () => {
    const { container, rerender } = render(
      <Timeline
        aria-label="Activity"
        items={[
          { id: "build", title: "Build" },
          { id: "deploy", title: "Deploy" },
        ]}
      />,
    );

    expect(
      container.querySelector(".dn-base-ui-timeline--show-hairline"),
    ).toBeNull();

    rerender(
      <Timeline
        aria-label="Activity"
        showHairline
        items={[
          { id: "build", title: "Build" },
          { id: "deploy", title: "Deploy" },
        ]}
      />,
    );

    expect(
      container.querySelector(".dn-base-ui-timeline--show-hairline"),
    ).toBeTruthy();
  });
});
