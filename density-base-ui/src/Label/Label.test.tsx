import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { Label } from "../index";

describe("Label", () => {
  it("renders a label presentation span with inherited size by default", () => {
    render(<Label>Queued</Label>);

    const label = screen.getByText("Queued");
    expect(label.tagName).toBe("SPAN");
    expect(label.getAttribute("data-dn-presentation")).toBe("label");
    expect(label.hasAttribute("data-dn-size")).toBe(false);
    expect(label.hasAttribute("data-dn-label-title")).toBe(false);
  });

  it("forwards semantic elements, refs, native props, and density scopes", () => {
    const labelRef = createRef<HTMLHeadingElement>();

    render(
      <Label
        as="h2"
        aria-describedby="queue-description"
        emphasis="secondary"
        id="queue-heading"
        ref={labelRef}
        size="lg"
        title
      >
        Queue heading
      </Label>,
    );

    const label = screen.getByRole("heading", {
      name: "Queue heading",
      level: 2,
    });
    expect(labelRef.current).toBe(label);
    expect(label.getAttribute("id")).toBe("queue-heading");
    expect(label.getAttribute("aria-describedby")).toBe("queue-description");
    expect(label.getAttribute("data-dn-presentation")).toBe("label");
    expect(label.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(label.getAttribute("data-dn-size")).toBe("lg");
    expect(label.getAttribute("data-dn-label-title")).toBe("");
  });

  it("marks title labels across the medium and semibold title size ranges", () => {
    const { rerender } = render(
      <Label size="md" title>
        Medium title
      </Label>,
    );

    expect(
      screen.getByText("Medium title").getAttribute("data-dn-label-title"),
    ).toBe("");

    rerender(
      <Label size="lg" title>
        Large title
      </Label>,
    );

    expect(
      screen.getByText("Large title").getAttribute("data-dn-label-title"),
    ).toBe("");
  });

  it("marks a label as a hover reveal target only when configured", () => {
    const { rerender } = render(<Label>Queued</Label>);

    expect(
      screen.getByText("Queued").hasAttribute("data-dn-reveal-target"),
    ).toBe(false);

    rerender(<Label hoverVisibility="hover">Queued</Label>);

    expect(
      screen.getByText("Queued").getAttribute("data-dn-reveal-target"),
    ).toBe("hover");
  });
});
