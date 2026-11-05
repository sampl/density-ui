import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { Text } from "../../index";

describe("Text", () => {
  it("renders a text presentation span with inherited size by default", () => {
    render(<Text>Queued</Text>);

    const text = screen.getByText("Queued");
    expect(text.classList.contains("dn-base-ui-text")).toBe(true);
    expect(text.tagName).toBe("SPAN");
    expect(text.hasAttribute("data-dn-size")).toBe(false);
    expect(text.hasAttribute("data-dn-text-title")).toBe(false);
  });

  it("forwards semantic elements, refs, native props, and density scopes", () => {
    const textRef = createRef<HTMLHeadingElement>();

    render(
      <Text
        as="h2"
        aria-describedby="queue-description"
        emphasis="secondary"
        id="queue-heading"
        ref={textRef}
        size="lg"
        title
      >
        Queue heading
      </Text>,
    );

    const text = screen.getByRole("heading", {
      name: "Queue heading",
      level: 2,
    });
    expect(textRef.current).toBe(text);
    expect(text.getAttribute("id")).toBe("queue-heading");
    expect(text.getAttribute("aria-describedby")).toBe("queue-description");
    expect(text.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(text.getAttribute("data-dn-size")).toBe("lg");
    expect(text.getAttribute("data-dn-text-title")).toBe("");
  });

  it("marks title text across the medium and semibold title size ranges", () => {
    const { rerender } = render(
      <Text size="md" title>
        Medium title
      </Text>,
    );

    expect(
      screen.getByText("Medium title").getAttribute("data-dn-text-title"),
    ).toBe("");

    rerender(
      <Text size="lg" title>
        Large title
      </Text>,
    );

    expect(
      screen.getByText("Large title").getAttribute("data-dn-text-title"),
    ).toBe("");
  });

  it("marks text as a hover reveal target only when configured", () => {
    const { rerender } = render(<Text>Queued</Text>);

    expect(
      screen.getByText("Queued").hasAttribute("data-dn-reveal-target"),
    ).toBe(false);

    rerender(<Text hoverVisibility="hover">Queued</Text>);

    expect(
      screen.getByText("Queued").getAttribute("data-dn-reveal-target"),
    ).toBe("hover");
  });
});
