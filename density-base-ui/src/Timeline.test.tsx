import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Timeline } from "./index";

describe("Timeline", () => {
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

  it("keeps an empty marker for the default dot", () => {
    const { container } = render(
      <Timeline
        aria-label="Activity"
        items={[{ id: "build", title: "Build" }]}
      />,
    );

    expect(
      container.querySelector(".dn-base-ui-timeline-marker")?.textContent,
    ).toBe("");
  });
});
